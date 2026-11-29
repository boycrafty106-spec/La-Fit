"""Build index.html from src/index.html.
Set PHONE (10-digit Indian mobile) once the owner confirms it, then run:  python3 build.py
- PHONE empty: enquiry buttons open the gym's Google Maps listing (which has a Call button); phone rows are hidden.
- PHONE set:   enquiry buttons open WhatsApp with a ready message; Call buttons and phone rows appear.
"""
import re, urllib.parse
PHONE = "8408804848"   # from the gym Instagram bio; confirm with owner
Q = "La Fit GYM Kothrud, Next to HP Petrol Pump, Opposite Karve Putla, Karve Road, Mayur Colony, Kothrud, Pune 411038"
q = urllib.parse.quote_plus(Q)
maps_search = "https://www.google.com/maps/search/?api=1&amp;query=" + q
maps_embed = "https://www.google.com/maps?q=" + q + "&amp;output=embed"

s = open('src/index.html').read()
digits = re.sub(r'\D', '', PHONE)[-10:]
if digits:
    wa = lambda m: 'https://wa.me/91' + digits + '?text=' + urllib.parse.quote(m.group(1), safe='')
    s = re.sub(r'<!--tel-->|<!--/tel-->', '', s)
    s = s.replace('{{phone_e164}}', '+91' + digits).replace('{{phone_pretty}}', '+91 %s %s' % (digits[:5], digits[5:]))
    s = s.replace('{{ld_tel}}', '"telephone":"+91%s",' % digits)
else:
    wa = lambda m: maps_search
    s = re.sub(r'<!--tel-->.*?<!--/tel-->', '', s, flags=re.S)
    s = s.replace('{{ld_tel}}', '')
s = re.sub(r'\{\{wa:(.*?)\}\}', wa, s)
s = s.replace('{{maps_search}}', maps_search).replace('{{maps_embed}}', maps_embed)
assert '{{' not in s, 'unreplaced token'
open('index.html', 'w').write(s)
print('built index.html', 'with phone' if digits else 'without phone (Maps fallback)')
