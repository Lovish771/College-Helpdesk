import re
from app.models import IntentPattern, Program

class IntentDetector:
    def __init__(self, use_cache=False):
        self.cache = {}
        self.use_cache = use_cache
        self._patterns_cache = None
        self._programs_cache = None

    def _get_patterns(self):
        if self.use_cache and self._patterns_cache is not None:
            return self._patterns_cache
        patterns = IntentPattern.query.filter_by(is_active=True).order_by(IntentPattern.priority.desc()).all()
        if self.use_cache:
            self._patterns_cache = patterns
        return patterns

    def _get_sorted_programs(self):
        if self.use_cache and self._programs_cache is not None:
            return self._programs_cache
        programs = Program.query.filter_by(is_active=True).all()
        sorted_programs = sorted(
            programs,
            key=lambda p: (
                p.id == 'btech-cse',
                -len(p.short_name)
            )
        )
        if self.use_cache:
            self._programs_cache = sorted_programs
        return sorted_programs
    
    def detect_intent(self, message):
        """
        Detect the primary intent from a user message.
        Returns tuple: (intent_name, confidence_score, matched_pattern)
        """
        message_lower = message.lower().strip()
        
        # Priority check: Compare / versus queries take absolute precedence
        if re.search(r'\b(compare|comparison|comparative|vs\.?|versus|difference\s+between)\b', message_lower):
            return 'compare_query', 0.99, 'compare_pattern'

        # Priority check: Hostel / mess fee queries shouldn't be hijacked by general fee_query
        if re.search(r'\b(hostel|hostels|mess|studio\s*apartment|seater|laundry)\b', message_lower) and not re.search(r'\b(tuition|b\.?tech|mba|bca|mca|b\.?com|bba)\b', message_lower):
            return 'hostel_query', 0.95, 'hostel_priority_pattern'

        # Load active intent patterns from memory cache / database ordered by priority
        patterns = self._get_patterns()
        
        best_match = None
        best_pattern = None
        highest_priority = -1
        
        for intent_obj in patterns:
            for pattern in intent_obj.patterns:
                try:
                    if re.search(pattern, message_lower, re.IGNORECASE):
                        if intent_obj.priority > highest_priority:
                            highest_priority = intent_obj.priority
                            best_match = intent_obj.intent_name
                            best_pattern = pattern
                except re.error:
                    continue
        
        if best_match:
            # High-confidence matched rule
            confidence = 0.95 if highest_priority >= 5 else 0.88
            return best_match, confidence, best_pattern

        # Built-in fallback intent patterns so conversational queries never fall through
        # when DB IntentPattern rows are partial or phrased colloquially
        fallback_rules = [
            ('hostel_query', r'\b(hostel|hostels|mess|accommodation|seater|studio|laundry|dorm|day\s*scholar)\b', 0.92),
            ('scholarship_query', r'\b(scholarship|scholarships|waiver|concession|merit\s*slab|lpunest\s*(?:slab|criteria|scholarship))\b', 0.92),
            ('placements', r'\b(placement|placements|package|packages|average\s*package|highest\s*package|ctc|salary|recruiter|recruiters)\b', 0.92),
            ('fee_query', r'\b(fee|fees|tuition|slab|slabs|fee\s*structure|charges|exam(?:ination)?\s*fee)\b', 0.90),
            ('admission_query', r'\b(admission|admissions|deadline|deadlines|documents|checklist|reporting|counselling|counseling|how\s+to\s+apply)\b', 0.90),
            ('eligibility_query', r'\b(eligibility|eligible|criteria|qualify|cutoff|cut-off)\b', 0.90),
            ('curriculum_query', r'\b(curriculum|syllabus|syllabi|subjects|modules)\b', 0.90),
            ('greeting', r'^(?:hi|hello|hey|namaste|hlo|yo|good\s*(?:morning|afternoon|evening))\b', 0.92),
        ]
        for intent_name, pat, conf in fallback_rules:
            if re.search(pat, message_lower, re.IGNORECASE):
                return intent_name, conf, f'builtin:{intent_name}'

        return 'unknown', 0.20, None
    
    def extract_program(self, message):
        """Extract program reference from message using name, short_name, aliases, or regex pattern"""
        sorted_programs = self._get_sorted_programs()
        prog_by_id = {p.id: p for p in sorted_programs}
        msg_lower = message.lower()
        msg_norm = re.sub(r'[().,/]+', ' ', msg_lower)
        msg_norm = re.sub(r'\s+', ' ', msg_norm).strip()
        
        # High-priority colloquial / alias matches (e.g. "ai ml", "aiml", "btech ai & ml")
        alias_map = [
            ('btech-aiml', r'\b(?:ai\s*(&|and|/)?\s*ml|aiml|b\.?\s*tech\s*ai|b\.?\s*tech\s*ml|artificial\s*intelligence|machine\s*learning)\b'),
            ('btech-ds', r'\b(?:data\s*science|datascience|big\s*data|b\.?\s*tech\s*ds)\b'),
            ('btech-cyber', r'\b(?:cyber\s*sec(?:urity)?|cybersecurity|ethical\s*hacking|information\s*security)\b'),
            ('btech-cloud', r'\b(?:cloud\s*computing|cloud\s*systems|b\.?\s*tech\s*cloud)\b'),
            ('btech-fullstack', r'\b(?:full\s*stack|fullstack|web\s*dev(?:elopment)?)\b'),
            ('btech-cse-hons', r'\b(?:cse\s*hons|computer\s*science\s*hons|b\.?\s*tech\s*cse\s*hons)\b'),
            ('btech-cse', r'\b(?:cse\s*core|b\.?\s*tech\s*cse|computer\s*science|b\.?\s*tech\s*computer\s*science|\bcse\b)\b'),
            ('bca-hons', r'\bbca\s*hons\b'),
            ('bca', r'\bbca\b'),
            ('mca', r'\bmca\b'),
            ('mba', r'\bmba\b'),
            ('bba-hons', r'\bbba\s*hons\b'),
            ('bba', r'\bbba\b'),
            ('bcom-hons', r'\bb\.?\s*com\b'),
            ('bsc-agri', r'\b(?:bsc\s*agri|b\.?\s*sc\s*agri|agriculture)\b'),
            ('bpharm', r'\b(?:b\.?\s*pharm|pharmacy)\b'),
        ]
        for pid, pat in alias_map:
            if re.search(pat, msg_lower, re.IGNORECASE) or re.search(pat, msg_norm, re.IGNORECASE):
                if pid in prog_by_id:
                    return prog_by_id[pid]

        # 1. Exact match with short_name or full name (specific first)
        for program in sorted_programs:
            short_l = program.short_name.lower()
            name_l = program.name.lower()
            if short_l in msg_lower or name_l in msg_lower or short_l in msg_norm or name_l in msg_norm:
                return program
        
        # 2. Pattern match via match_pattern (specific first)
        for program in sorted_programs:
            if program.match_pattern:
                try:
                    if re.search(program.match_pattern, msg_lower, re.IGNORECASE) or re.search(program.match_pattern, msg_norm, re.IGNORECASE):
                        return program
                except re.error:
                    continue
        
        return None

    def extract_programs(self, message):
        """Extract multiple program references from message"""
        sorted_programs = self._get_sorted_programs()
        msg_lower = message.lower()
        matched = []
        
        for program in sorted_programs:
            if program.short_name.lower() in msg_lower or program.name.lower() in msg_lower:
                if program not in matched:
                    matched.append(program)
            elif program.match_pattern:
                try:
                    if re.search(program.match_pattern, msg_lower, re.IGNORECASE):
                        if program not in matched:
                            matched.append(program)
                except re.error:
                    continue
        
        return matched
    
    def extract_semester(self, message):
        """Extract semester/year from message"""
        message_lower = message.lower()
        
        # Match "Semester X" or "Sem X"
        sem_match = re.search(r'(?:semester|sem)\s*(\d+)', message_lower)
        if sem_match:
            return int(sem_match.group(1))
        
        # Match "Xth year" and convert to first semester of that year
        year_match = re.search(r'(\d+)(?:st|nd|rd|th)?\s*year', message_lower)
        if year_match:
            year = int(year_match.group(1))
            return year * 2 - 1
        
        return None
    
    def extract_fee_type(self, message):
        """Extract fee type from message"""
        message_lower = message.lower()
        
        if 'hostel' in message_lower:
            return 'hostel'
        elif 'tuition' in message_lower:
            return 'tuition'
        elif 'annual' in message_lower or 'year' in message_lower:
            return 'annual'
        elif 'semester' in message_lower or 'sem' in message_lower:
            return 'semester'
        elif 'exam' in message_lower:
            return 'exam'
        
        return 'all'
