(() => {
  'use strict';

  const bodySources = {
    1: { c: "top 01 - pinterest-083-603482418848768080-Otter-Landing-Page-Inspiration-and-More.jpg", o: "top 01 - pinterest-083-603482418848768080-Otter-Landing-Page-Inspiration-and-More.jpg" },
    2: { c: "top 22 - pinterest-080-31032684919079508-Child-Care-Non-Profit-Website-Homepage-Design.jpg", o: "top 22 - pinterest-080-31032684919079508-Child-Care-Non-Profit-Website-Homepage-Design.jpg" },
    3: { c: "top 02 - behance-037-01-main-230210687-BrightNest-Website-Design-for-a-Preschool-Brand.jpg", o: "top 02 - behance-037-01-main-230210687-BrightNest-Website-Design-for-a-Preschool-Brand.jpg" },
    4: { c: "top 23 - behance-024-01-main-171542459-Preschool-Website.png", o: "top 23 - behance-024-01-main-171542459-Preschool-Website.png" },
    5: { c: "top 03 - dribbble-0177-27013810-Edukeed-Learning-Landing-page-body-02.jpg", o: "top 03 - dribbble-0177-27013810-Edukeed-Learning-Landing-page-body-02.jpg" },
    6: { c: "top 23 - dribbble-0056-25413668-Luminaries-Mind-Preschool-Landing-Page-body-01.png", o: "top 23 - dribbble-0056-25413668-Luminaries-Mind-Preschool-Landing-Page-body-01.png" },
    7: { c: "top 03 - pinterest-005-587719820172674360-Kindar-Kindergarten-School-Elementor-Template-Kit.jpg", o: "top 03 - pinterest-005-587719820172674360-Kindar-Kindergarten-School-Elementor-Template-Kit.jpg" },
    8: { c: "top 23 - pinterest-081-226446687508068115-Kinda-Kindergarten-Preschool-WordPress-Theme.jpg", o: "top 23 - pinterest-081-226446687508068115-Kinda-Kindergarten-Preschool-WordPress-Theme.jpg" },
    9: { c: "top 04 - behance-197-02-body-235882539-Website-redesign-for-a-Lighthouse-Early-Learning-Center.jpg", o: "top 04 - behance-197-02-body-235882539-Website-redesign-for-a-Lighthouse-Early-Learning-Center.jpg" },
    10: { c: "top 24 - behance-034-01-main-204656221-preschools-WordPress-Website-Design.jpg", o: "top 24 - behance-034-01-main-204656221-preschools-WordPress-Website-Design.jpg" },
    11: { c: "top 05 - behance-053-01-main-60806941-Kids-Castle-Preschool-website-index-page.jpg", o: "top 05 - behance-053-01-main-60806941-Kids-Castle-Preschool-website-index-page.jpg" },
    12: { c: "top 24 - pinterest-074-675540012899813052-Website-Design.png", o: "top 24 - pinterest-074-675540012899813052-Website-Design.png" },
    13: { c: "top 05 - pinterest-107-736268239084765498-Kidzy.png", o: "top 05 - pinterest-107-736268239084765498-Kidzy.png" },
    14: { c: "top 25 - behance-035-01-main-251192067-Magical-Beginnings-Preschool-Childcare.png", o: "top 25 - behance-035-01-main-251192067-Magical-Beginnings-Preschool-Childcare.png" },
    15: { c: "top 06 - behance-207-02-body-218420915-Wordpress-Day-Care-Website-Day-Care-Website.webp", o: "top 06 - behance-207-02-body-218420915-Wordpress-Day-Care-Website-Day-Care-Website.webp" },
    16: { c: "top 25 - dribbble-0104-26524403-Rainbow-Kids-School-Website-body-02.jpg", o: "top 25 - dribbble-0104-26524403-Rainbow-Kids-School-Website-body-02.jpg" },
    17: { c: "top 07 - behance-020-02-body-246916147-Modern-Preschool-Website-Design-EduKids-UI-Case-Study.png", o: "top 07 - behance-020-02-body-246916147-Modern-Preschool-Website-Design-EduKids-UI-Case-Study.png" },
    18: { c: "top 25 - pinterest-011-18225573483398847-Kinten-kindergarten-Play-School-PSD-Template.jpg", o: "top 25 - pinterest-011-18225573483398847-Kinten-kindergarten-Play-School-PSD-Template.jpg" },
    19: { c: "top 08 - pinterest-121-984318062287247681-Learn-And-Grow-Childcare-Wix-Website.jpg", o: "top 08 - pinterest-121-984318062287247681-Learn-And-Grow-Childcare-Wix-Website.jpg" },
    20: { c: "top 26 - behance-039-01-main-240217785-Little-Harvard-Preschool.png", o: "top 26 - behance-039-01-main-240217785-Little-Harvard-Preschool.png" },
    21: { c: "top 09 - behance-047-01-main-206587053-Little-Champs-Preschool-Website.png", o: "top 09 - behance-047-01-main-206587053-Little-Champs-Preschool-Website.png" },
    22: { c: "top 26 - pinterest-030-252834966565307725-Kidzy-Responsive-Joomla-Template-for-Kindergartens.png", o: "top 26 - pinterest-030-252834966565307725-Kidzy-Responsive-Joomla-Template-for-Kindergartens.png" },
    23: { c: "top 09 - pinterest-102-2462974790087248-VidyArk-Montessori-School.png", o: "top 09 - pinterest-102-2462974790087248-VidyArk-Montessori-School.png" },
    24: { c: "top 28 - behance-054-01-main-202614039-Henny-Penny-Preschool-Day-Care.png", o: "top 28 - behance-054-01-main-202614039-Henny-Penny-Preschool-Day-Care.png" },
    25: { c: "top 40 - behance-230-01-main-30748295-Montessori-Kids-House-Website.jpg", o: "top 40 - behance-230-01-main-30748295-Montessori-Kids-House-Website.jpg" },
    26: { c: "top 28 - pinterest-026-55380270414467903-Kids-Playschool-Website-Design.jpg", o: "top 28 - pinterest-026-55380270414467903-Kids-Playschool-Website-Design.jpg" },
    27: { c: "top 11 - behance-076-01-main-60868741-COMBI-PLAZA-WEBSITE-LAYOUT.jpg", o: "top 11 - behance-076-01-main-60868741-COMBI-PLAZA-WEBSITE-LAYOUT.jpg" },
    28: { c: "top 29 - dribbble-0121-25333736-EdTech-Kids-Learning-Platform-Landing-Page-Design-body-01.png", o: "top 29 - dribbble-0121-25333736-EdTech-Kids-Learning-Platform-Landing-Page-Design-body-01.png" },
    29: { c: "top 11 - dribbble-0368-27208391-Modern-Kids-Kindergarten-School-Website-UI-Design-body-01.png", o: "top 11 - dribbble-0368-27208391-Modern-Kids-Kindergarten-School-Website-UI-Design-body-01.png" },
    30: { c: "top 29 - pinterest-050-251146116753662863-Our-Services-Kindergarten-Preschool-WordPress-Them.jpg", o: "top 29 - pinterest-050-251146116753662863-Our-Services-Kindergarten-Preschool-WordPress-Them.jpg" },
    31: { c: "top 12 - dribbble-0005-26036875-Cubico-Preschool-Daycare-Services-Website-body-01.jpg", o: "top 12 - dribbble-0005-26036875-Cubico-Preschool-Daycare-Services-Website-body-01.jpg" },
    32: { c: "top 30 - behance-064-01-main-35940081-Preschool-Website-Design-UI.jpg", o: "top 30 - behance-064-01-main-35940081-Preschool-Website-Design-UI.jpg" },
    33: { c: "top 14 - behance-196-03-body-153493565-Kids-Education-Website-Design.webp", o: "top 14 - behance-196-03-body-153493565-Kids-Education-Website-Design.webp" },
    34: { c: "top 31 - behance-066-01-main-203470117-MMI-PRESCHOOL-UI-UX-Website.jpg", o: "top 31 - behance-066-01-main-203470117-MMI-PRESCHOOL-UI-UX-Website.jpg" },
    35: { c: "top 14 - pinterest-037-984318062287247660-Child-Care-Website-Template-for-Teachers-Daycare-T.jpg", o: "top 14 - pinterest-037-984318062287247660-Child-Care-Website-Template-for-Teachers-Daycare-T.jpg" },
    36: { c: "top 31 - dribbble-0130-24802032-Website-design-for-child-care-app-body-01.png", o: "top 31 - dribbble-0130-24802032-Website-design-for-child-care-app-body-01.png" },
    37: { c: "top 15 - behance-200-01-main-230251647-Custom-Squarespace-Website-The-Blue-Hippo-Daycare.png", o: "top 15 - behance-200-01-main-230251647-Custom-Squarespace-Website-The-Blue-Hippo-Daycare.png" },
    38: { c: "top 31 - pinterest-048-173670129368748643-Bridge-WordPress-Theme-Kindergarten-Demo.jpg", o: "top 31 - pinterest-048-173670129368748643-Bridge-WordPress-Theme-Kindergarten-Demo.jpg" },
    39: { c: "top 15 - dribbble-0099-18867455-Kids-Education-Website-design-body-01.jpg", o: "top 15 - dribbble-0099-18867455-Kids-Education-Website-design-body-01.jpg" },
    40: { c: "top 32 - behance-069-01-main-242853539-School-Website-Design.jpg", o: "top 32 - behance-069-01-main-242853539-School-Website-Design.jpg" },
    41: { c: "top 15 - pinterest-051-329607266504338336-Kindergarten-Children-Care-WordPress-Theme.jpg", o: "top 15 - pinterest-051-329607266504338336-Kindergarten-Children-Care-WordPress-Theme.jpg" },
    42: { c: "top 32 - dribbble-0130-24802032-Website-design-for-child-care-app-body-03.png", o: "top 32 - dribbble-0130-24802032-Website-design-for-child-care-app-body-03.png" },
    43: { c: "top 16 - dribbble-0102-24320478-kidizro-Kids-Education-Website-body-04.jpg", o: "top 16 - dribbble-0102-24320478-kidizro-Kids-Education-Website-body-04.jpg" },
    44: { c: "top 32 - pinterest-062-173670129368552513-Lilo-Babysitting-and-Child-Care-Theme.jpg", o: "top 32 - pinterest-062-173670129368552513-Lilo-Babysitting-and-Child-Care-Theme.jpg" },
    45: { c: "top 16 - pinterest-130-312155817914825204-KidsAcademy-Preschool-Homepage.jpg", o: "top 16 - pinterest-130-312155817914825204-KidsAcademy-Preschool-Homepage.jpg" },
    46: { c: "top 33 - behance-072-01-main-41813865-The-Preschool-App-Landing-Page-Entry.png", o: "top 33 - behance-072-01-main-41813865-The-Preschool-App-Landing-Page-Entry.png" },
    47: { c: "top 17 - dribbble-0182-27661979-Modern-kid-Education-Website-Landing-Page-UI-UX-Design-body-01.jpg", o: "top 17 - dribbble-0182-27661979-Modern-kid-Education-Website-Landing-Page-UI-UX-Design-body-01.jpg" },
    48: { c: "top 33 - pinterest-052-1041246376353582710-Kindergarten-school-website.jpg", o: "top 33 - pinterest-052-1041246376353582710-Kindergarten-school-website.jpg" },
    49: { c: "top 17 - pinterest-040-251146116752778221-News-Kindergarten-Baby-Care-Elementor-Template-Kit.jpg", o: "top 17 - pinterest-040-251146116752778221-News-Kindergarten-Baby-Care-Elementor-Template-Kit.jpg" },
    50: { c: "top 34 - behance-081-01-main-206578137-The-Lil-Pioneers-Preschool-Website.png", o: "top 34 - behance-081-01-main-206578137-The-Lil-Pioneers-Preschool-Website.png" },
    51: { c: "top 18 - dribbble-0122-27385768-Kids-Learning-Platform-Landing-page-body-02.png", o: "top 18 - dribbble-0122-27385768-Kids-Learning-Platform-Landing-page-body-02.png" },
    52: { c: "top 35 - behance-082-02-body-157534357-Preschool-Landing-Page.png", o: "top 35 - behance-082-02-body-157534357-Preschool-Landing-Page.png" },
    53: { c: "top 18 - pinterest-047-363947213637427037-Wordpress-Theme-Child-Care.png", o: "top 18 - pinterest-047-363947213637427037-Wordpress-Theme-Child-Care.png" },
    54: { c: "top 36 - behance-206-01-main-135734483-Daycare-website-design.png", o: "top 36 - behance-206-01-main-135734483-Daycare-website-design.png" },
    55: { c: "top 19 - dribbble-0309-23440837-Kindergarten-Website-Template-Design-body-02.png", o: "top 19 - dribbble-0309-23440837-Kindergarten-Website-Template-Design-body-02.png" },
    56: { c: "top 37 - behance-216-02-body-234174721-Creative-Learning-Website-Design-for-Kids-Education.png", o: "top 37 - behance-216-02-body-234174721-Creative-Learning-Website-Design-for-Kids-Education.png" },
    57: { c: "top 19 - pinterest-072-540009811582021051-Kidscool-Children-Kids-LMS-School-WordPress-Theme.jpg", o: "top 19 - pinterest-072-540009811582021051-Kidscool-Children-Kids-LMS-School-WordPress-Theme.jpg" },
    58: { c: "top 37 - dribbble-0189-23263520-Kids-Party-Entertainment-Service-Landing-Page-body-02.png", o: "top 37 - dribbble-0189-23263520-Kids-Party-Entertainment-Service-Landing-Page-body-02.png" },
    59: { c: "top 20 - dribbble-0372-25452402-Childzona-Kindergarten-Website-body-02.png", o: "top 20 - dribbble-0372-25452402-Childzona-Kindergarten-Website-body-02.png" },
    60: { c: "top 37 - pinterest-086-6614730697477562-Kids-Pediatric-and-Speech-Therapy-Premium-WordPres.jpg", o: "top 37 - pinterest-086-6614730697477562-Kids-Pediatric-and-Speech-Therapy-Premium-WordPres.jpg" },
    61: { c: "top 20 - pinterest-063-194358540163124851-Landing.jpg", o: "top 20 - pinterest-063-194358540163124851-Landing.jpg" },
    62: { c: "top 38 - behance-219-02-body-250538017-Kiddy-Kids-Education-Learning-Landing-Page.png", o: "top 38 - behance-219-02-body-250538017-Kiddy-Kids-Education-Learning-Landing-Page.png" },
    63: { c: "top 21 - behance-008-01-main-144195173-Preschool-Web-Template.jpg", o: "top 21 - behance-008-01-main-144195173-Preschool-Web-Template.jpg" },
    64: { c: "top 38 - dribbble-0205-27676445-NexLearn-Playful-Kids-Learning-Website-body-03.jpg", o: "top 38 - dribbble-0205-27676445-NexLearn-Playful-Kids-Learning-Website-body-03.jpg" },
    65: { c: "top 21 - dribbble-0012-27545834-Baby-Kids-Education-Website-Template-for-Daycare-Preschool-body-18.jpg", o: "top 21 - dribbble-0012-27545834-Baby-Kids-Education-Website-Template-for-Daycare-Preschool-body-18.jpg" },
    66: { c: "top 38 - pinterest-096-85286986689095231-Shadhin-Ahmed-s-Ui-Kit-Landing-Page-Kids-Learning-.png", o: "top 38 - pinterest-096-85286986689095231-Shadhin-Ahmed-s-Ui-Kit-Landing-Page-Kids-Learning-.png" },
    67: { c: "top 21 - pinterest-104-251146116755846613-About-Us-Children-Kindergarten-WordPress-Theme.jpg", o: "top 21 - pinterest-104-251146116755846613-About-Us-Children-Kindergarten-WordPress-Theme.jpg" },
    68: { c: "top 39 - behance-221-01-main-191552689-Play-School-Website-UI-Design.jpg", o: "top 39 - behance-221-01-main-191552689-Play-School-Website-UI-Design.jpg" },
    69: { c: "top 22 - behance-017-01-main-68254433-Daycare-and-Preschool.jpg", o: "top 22 - behance-017-01-main-68254433-Daycare-and-Preschool.jpg" },
    70: { c: "top 39 - dribbble-0253-17452858-SummerWonders-Summer-Camp-Event-Landing-Page-body-01.jpg", o: "top 39 - dribbble-0253-17452858-SummerWonders-Summer-Camp-Event-Landing-Page-body-01.jpg" },
    71: { c: "top 22 - dribbble-0054-27443214-Daycare-Preschool-Website-Template-Wix-Studio-body-01.jpg", o: "top 22 - dribbble-0054-27443214-Daycare-Preschool-Website-Template-Wix-Studio-body-01.jpg" },
    72: { c: "top 39 - pinterest-100-63683782247033880-Sweet-Giggles.jpg", o: "top 39 - pinterest-100-63683782247033880-Sweet-Giggles.jpg" },
    73: { c: "bcutted-01.jpg", o: null },
    74: { c: "cutted-01.jpg", o: null },
    75: { c: "cutted-02.jpg", o: null },
    76: { c: "cutted-03.jpg", o: null },
    77: { c: "cutted-04.jpg", o: null },
    78: { c: "cutted-05.jpg", o: null },
    79: { c: "cutted-06.jpg", o: null },
    80: { c: "cutted-07.jpg", o: null },
    81: { c: "cutted-08.jpg", o: null },
    82: { c: "cutted-09.jpg", o: null },
    83: { c: "cutted-10.jpg", o: null },
    84: { c: "cutted-11.jpg", o: null },
    85: { c: "cutted-12.jpg", o: null },
    86: { c: "cutted-13.jpg", o: null },
    87: { c: "cutted-14.jpg", o: null },
    88: { c: "cutted-15.jpg", o: null },
    89: { c: "cutted-16.jpg", o: null },
    90: { c: "cutted-17.jpg", o: null },
    91: { c: "cutted-18.jpg", o: null },
    92: { c: "cutted-19.jpg", o: null },
    93: { c: "cutted-20.jpg", o: null },
    94: { c: "cutted-21.jpg", o: null },
    95: { c: "cutted-22.jpg", o: null },
    96: { c: "cutted-23.jpg", o: null },
    97: { c: "cutted-24.jpg", o: null },
    98: { c: "cutted-25.jpg", o: null },
    99: { c: "cutted-26.jpg", o: null },
    100: { c: "cutted-27.jpg", o: null },
    101: { c: "cutted-28.jpg", o: null },
    102: { c: "cutted-31.jpg", o: null },
    103: { c: "cutted-32.jpg", o: null },
    104: { c: "cutted-33.jpg", o: null },
    105: { c: "cutted-34.jpg", o: null },
    106: { c: "cutted-35.jpg", o: null },
    107: { c: "cutted-36.jpg", o: null },
    108: { c: "cutted-37.jpg", o: null },
    109: { c: "cutted-38.jpg", o: null },
    110: { c: "cutted-39.jpg", o: null },
    111: { c: "cutted-40.jpg", o: null },
    112: { c: "cutted-41.jpg", o: null },
    113: { c: "cutted-42.jpg", o: null },
    114: { c: "cutted-43.jpg", o: null },
    115: { c: "cutted-44.jpg", o: null },
    116: { c: "cutted-45.jpg", o: null },
    117: { c: "cutted-46.jpg", o: null },
    118: { c: "cutted-47.jpg", o: null },
    119: { c: "cutted-48.jpg", o: null },
    120: { c: "cutted-49.jpg", o: null },
    121: { c: "cutted-50.jpg", o: null },
    122: { c: "cutted-51.jpg", o: null },
    123: { c: "cutted-52.jpg", o: null },
    124: { c: "cutted-54.jpg", o: null },
    125: { c: "cutted-55.jpg", o: null },
    126: { c: "cutted-56.jpg", o: null },
    127: { c: "cutted-57.jpg", o: null },
    128: { c: "cutted-58.jpg", o: null },
    129: { c: "cutted-59.jpg", o: null },
    130: { c: "cutted-60.jpg", o: null },
    131: { c: "cutted-61.jpg", o: null },
    132: { c: "cutted-62.jpg", o: null },
    133: { c: "cutted-63.jpg", o: null },
    134: { c: "cutted-64.jpg", o: null },
    135: { c: "cutted-65.jpg", o: null },
    136: { c: "cutted-66.jpg", o: null },
    137: { c: "cutted-67.jpg", o: null },
    138: { c: "cutted-68.jpg", o: null },
    139: { c: "cutted-69.jpg", o: null },
    140: { c: "cutted-70.jpg", o: null },
    141: { c: "cutted-71.jpg", o: null },
    142: { c: "cutted-72.jpg", o: null },
    143: { c: "cutted-73.jpg", o: null },
    144: { c: "cutted-74.jpg", o: null },
    145: { c: "cutted-75.jpg", o: null },
    146: { c: "cutted-76.jpg", o: null },
    147: { c: "cutted-77.jpg", o: null },
    148: { c: "cutted-78.jpg", o: null },
    149: { c: "cutted-79.jpg", o: null },
    150: { c: "cutted-80.jpg", o: null },
    151: { c: "cutted-81.jpg", o: null },
    152: { c: "cutted-82.jpg", o: null },
    153: { c: "cutted-83.jpg", o: null },
    154: { c: "cutted-84.jpg", o: null },
    155: { c: "cutted-85.jpg", o: null },
    156: { c: "cutted-86.jpg", o: null },
    157: { c: "cutted-87.jpg", o: null },
    158: { c: "cutted-88.jpg", o: null },
    159: { c: "cutted-89.jpg", o: null },
    160: { c: "cutted-90.jpg", o: null },
    161: { c: "cutted-91.jpg", o: null },
    162: { c: "cutted-92.jpg", o: null },
    163: { c: "cutted-93.jpg", o: null },
    164: { c: "cutted-94.jpg", o: null },
    165: { c: "cutted-95.jpg", o: null },
    166: { c: "cutted-96.jpg", o: null },
    167: { c: "cutted-97.jpg", o: null },
    168: { c: "cutted-98.jpg", o: null },
    169: { c: "cutted-99.jpg", o: null },
    170: { c: "cutted-100.jpg", o: null },
    171: { c: "cutted-101.jpg", o: null },
    172: { c: "cutted-102.jpg", o: null },
    173: { c: "cutted-103.jpg", o: null },
    174: { c: "cutted-104.jpg", o: null },
    175: { c: "cutted-105.jpg", o: null },
    176: { c: "cutted-106.jpg", o: null },
    177: { c: "cutted-107.jpg", o: null },
    178: { c: "cutted-108.jpg", o: null },
    179: { c: "cutted-109.jpg", o: null },
    180: { c: "cutted-110.jpg", o: null },
    181: { c: "cutted-111.jpg", o: null },
    182: { c: "cutted-112.jpg", o: null },
    183: { c: "cutted-113.jpg", o: null },
    184: { c: "cutted-114.jpg", o: null },
    185: { c: "cutted-115.jpg", o: null },
    186: { c: "cutted-116.jpg", o: null },
    187: { c: "cutted-117.jpg", o: null },
    188: { c: "cutted-118.jpg", o: null },
    189: { c: "cutted-119.jpg", o: null },
    190: { c: "cutted-120.jpg", o: null },
    191: { c: "cutted-121.jpg", o: null },
    192: { c: "cutted-122.jpg", o: null },
    193: { c: "cutted-123.jpg", o: null },
    194: { c: "cutted-124.jpg", o: null },
    195: { c: "cutted-125.jpg", o: null },
    196: { c: "cutted-126.jpg", o: null },
    197: { c: "cutted-127.jpg", o: null },
    198: { c: "jcutted-01.jpg", o: null },
    199: { c: "jcutted-02.jpg", o: null },
    200: { c: "jcutted-03.jpg", o: null },
    201: { c: "jcutted-04.jpg", o: null },
    202: { c: "jcutted-06.jpg", o: null },
    203: { c: "jcutted-07.jpg", o: null },
    204: { c: "jcutted-08.jpg", o: null },
    205: { c: "jcutted-09.jpg", o: null },
    206: { c: "jcutted-10.jpg", o: null },
    207: { c: "jcutted-11.jpg", o: null },
    208: { c: "jcutted-12.jpg", o: null },
    209: { c: "jcutted-13.jpg", o: null },
    210: { c: "jcutted-14.jpg", o: null },
    211: { c: "jcutted-18.jpg", o: null },
    212: { c: "jcutted-20.jpg", o: null },
    213: { c: "jcutted-22.jpg", o: null },
    214: { c: "jcutted-24.jpg", o: null },
    215: { c: "jcutted-25.jpg", o: null },
    216: { c: "jcutted-27.jpg", o: null },
    217: { c: "jcutted-28.jpg", o: null },
    218: { c: "jcutted-29.jpg", o: null },
    219: { c: "jcutted-30.jpg", o: null },
    220: { c: "jcutted-31.jpg", o: null },
    221: { c: "jcutted-32.jpg", o: null },
    222: { c: "jcutted-33.jpg", o: null },
    223: { c: "jcutted-34.jpg", o: null },
    224: { c: "jcutted-35.jpg", o: null },
    225: { c: "jcutted-36.jpg", o: null },
    226: { c: "jcutted-37.jpg", o: null },
    227: { c: "jcutted-38.jpg", o: null },
    228: { c: "jcutted-39.jpg", o: null },
    229: { c: "jcutted-40.jpg", o: null },
    230: { c: "jcutted-41.jpg", o: null },
    231: { c: "jcutted-42.jpg", o: null },
    232: { c: "jcutted-44.jpg", o: null },
    233: { c: "jcutted-45.jpg", o: null }
  };
  const heroCrop = 'referencias/references-used/hero/cutted-section/cutted-01.jpg';
  const footerCrop = 'referencias/references-used/footer/cutted-section/cutted-03.jpg';
  const sourceMap = {
    H0: { c: 'referencias/final-references/top 20/top 5/hero/auWek9nHD7WH.jpg', omitOriginal: true },
    H1: { c: heroCrop, o: heroCrop, hasOriginal: false },
    H2: { c: heroCrop, o: heroCrop, hasOriginal: false },
    F1: { c: footerCrop, o: footerCrop, hasOriginal: false },
    F2: { c: footerCrop, o: footerCrop, hasOriginal: false }
  };
  Object.entries(bodySources).forEach(([number, files]) => {
    const folder = `referencias/references-used/body-content/section ${number}/`;
    const crop = `${folder}cutted-section/${files.c}`;
    sourceMap[number] = {
      c: crop,
      o: files.o ? `${folder}original/${files.o}` : crop,
      hasOriginal: Boolean(files.o)
    };
  });

  sourceMap['195'] = {
    c: "../dermatology/referencias/references-used/body-content/section 195/cutted-section/cutted-01.jpg",
    o: "../dermatology/referencias/references-used/body-content/section 13/original/top 27 - dribbble-092-body-03-27326950-lunera-skin-skincare-website-design.png",
    hasOriginal: true
  };

  sourceMap['208'] = {
    c: "../dermatology/referencias/references-used/body-content/section 208/cutted-section/cutted-01.jpg",
    o: "../dermatology/referencias/references-used/body-content/section 24/original/top 36 - dribbble-231-body-03-25547178-Skincare-Clinic-Landing-Page.jpg",
    hasOriginal: true
  };

  sourceMap['187'] = {
    c: '../dermatology/referencias/references-used/body-content/section 187/cutted-section/cutted-01.jpg',
    o: '../dermatology/referencias/references-used/body-content/section 187/cutted-section/cutted-01.jpg',
    hasOriginal: false,
    omitOriginal: true
  };
  sourceMap['179'] = {
    c: '../dermatology/referencias/references-used/body-content/section 179/cutted-section/cutted-01.jpg',
    o: '../dermatology/referencias/references-used/body-content/section 70/original/top 44 - behance-069-body-02-249655827-wordpress-website-design-for-dermatology-skincare-c9716ffbdb.webp',
    hasOriginal: true
  };

  sourceMap['114b'] = {
    c: '../industrial/referencias/references-used/body-content/section 114/cutted-section/cutted-42.jpg',
    o: '../industrial/referencias/references-used/body-content/section 114/cutted-section/cutted-42.jpg',
    hasOriginal: false,
    omitOriginal: true
  };

  sourceMap['114c'] = { ...sourceMap['114b'] };

  sourceMap['234'] = {
    c: 'referencias/references-used/body-content/section 234/cutted-section/ribbon.png',
    omitOriginal: true
  };

  sourceMap['178b'] = { ...sourceMap['178'] };
  sourceMap['139b'] = { ...sourceMap['139'] };
  sourceMap['142b'] = { ...sourceMap['142'] };
  sourceMap['67b'] = { ...sourceMap['67'] };
  sourceMap['139c'] = { ...sourceMap['139'] };
  sourceMap['89b'] = { ...sourceMap['89'] };
  sourceMap['89c'] = { ...sourceMap['89b'] };
  sourceMap['89d'] = { ...sourceMap['89c'] };
  sourceMap['155b'] = { ...sourceMap['155'] };
  sourceMap['130b'] = { ...sourceMap['130'] };
  sourceMap['130c'] = { ...sourceMap['130b'] };
  sourceMap['130d'] = { ...sourceMap['130c'] };
  sourceMap['130db'] = { ...sourceMap['130d'] };

  sourceMap['169z'] = {
    c: '../agro/referencias/references-used/body-content/section 169/cutted-section/kcutted-08.jpg',
    o: '../agro/referencias/references-used/body-content/section 169/cutted-section/kcutted-08.jpg',
    hasOriginal: false
  };
  sourceMap['74cz'] = {
    c: '../industrial/referencias/references-used/body-content/section 74/cutted-section/cutted-02.jpg',
    o: '../industrial/referencias/final-references/top 01 - behance-104-body-01-253679763-industrial-manufacturing-website-design.jpg',
    hasOriginal: true
  };
  sourceMap['126cz'] = {
    c: '../industrial/referencias/references-used/body-content/section 126/cutted-section/cutted-55.jpg',
    omitOriginal: true
  };

  sourceMap['87b'] = { ...sourceMap['87'] };
  sourceMap['150b'] = { ...sourceMap['150'] };
  sourceMap['107b'] = { ...sourceMap['107'] };
  sourceMap['107c'] = { ...sourceMap['107'] };
  sourceMap['95b'] = { ...sourceMap['95'] };
  sourceMap['95c'] = { ...sourceMap['95'] };
  sourceMap['231b'] = { ...sourceMap['231'] };
  sourceMap['231c'] = { ...sourceMap['231'] };
  sourceMap['231d'] = { ...sourceMap['231'] };
sourceMap['207b'] = { ...sourceMap['207'] };
sourceMap['176b'] = { ...sourceMap['176'] };

  const localRoot = 'http://localhost/templates/childcare/';
  const selectedNumbers = [];
  let multiCopyEnabled = false;
  let copyQueue = Promise.resolve();
  window.kinderwooReferenceSelection = selectedNumbers;

  const toLocalUrl = (path) => `${localRoot}${encodeURI(path)}`;
  const copyValue = async (value) => {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(value);
        return;
      } catch (_) {
        // Browsers may permit a user-initiated copy without Clipboard API access.
      }
    }
    const helper = document.createElement('textarea');
    helper.value = value;
    helper.setAttribute('readonly', '');
    helper.style.cssText = 'position:fixed;opacity:0;pointer-events:none;';
    document.body.append(helper);
    helper.select();
    try {
      if (!document.execCommand('copy')) throw new Error('Clipboard write failed.');
    } finally {
      helper.remove();
    }
  };

  const queueCopy = (value) => {
    copyQueue = copyQueue.catch(() => {}).then(() => copyValue(value));
    return copyQueue;
  };

  const setMultiState = (enabled) => {
    if (enabled && !multiCopyEnabled) selectedNumbers.length = 0;
    multiCopyEnabled = enabled;
    document.querySelectorAll('.reference-control--multi').forEach((button) => {
      button.classList.toggle('is-active', enabled);
      button.setAttribute('aria-pressed', String(enabled));
    });
  };

  const makeLink = (label, url, className, description) => {
    const link = document.createElement('a');
    link.className = `reference-control ${className}`;
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = label;
    link.setAttribute('aria-label', description);
    return link;
  };

  const makeButton = (label, className, description) => {
    const button = document.createElement('button');
    button.className = `reference-control ${className}`;
    button.type = 'button';
    button.textContent = label;
    button.setAttribute('aria-label', description);
    return button;
  };

  const targets = [...document.querySelectorAll('body > main > section[data-reference-section], body > footer[data-reference-section], #section-169z, #section-74cz, #section-126cz')];
  targets.forEach((target) => {
    const number = target.dataset.referenceSection;
    const paths = sourceMap[number];
    if (!paths) {
      console.error(`Missing image mapping for ${number}.`);
      return;
    }
    const description = number.startsWith('H') ? `hero ${number}` : number.startsWith('F') ? `footer ${number}` : `body section ${number}`;
    const controls = document.createElement('div');
    controls.className = 'reference-controls';
    controls.setAttribute('aria-label', `${description} tools`);
    const cropLink = makeLink('C', toLocalUrl(paths.c), 'reference-control--crop', `Open cropped image for ${description}`);
    const originalDescription = paths.hasOriginal
      ? `Open original image for ${description}`
      : `Open supplied source image for ${description}; separate original unavailable`;
    controls.append(cropLink);
    if (!paths.omitOriginal) {
      const originalLink = makeLink('O', toLocalUrl(paths.o), 'reference-control--original', originalDescription);
      originalLink.title = originalDescription;
      originalLink.dataset.originalAvailable = String(paths.hasOriginal);
      controls.append(originalLink);
    }
    const numberButton = makeButton(number, 'reference-control--number', `Copy section code ${number}`);
    const multiButton = makeButton('C+', 'reference-control--multi', 'Toggle multi-copy for section codes');
    multiButton.setAttribute('aria-pressed', 'false');
    let acknowledgement;
    numberButton.addEventListener('click', async () => {
      if (multiCopyEnabled && !selectedNumbers.includes(number)) selectedNumbers.push(number);
      const value = multiCopyEnabled ? selectedNumbers.join(',') : number;
      try {
        await queueCopy(value);
      } catch (_) {
        numberButton.title = 'Copy failed. Please allow clipboard writing and try again.';
        return;
      }
      window.clearTimeout(acknowledgement);
      numberButton.title = `Copied ${value}`;
      numberButton.textContent = '\u2713';
      numberButton.classList.add('is-copied');
      acknowledgement = window.setTimeout(() => {
        numberButton.textContent = number;
        numberButton.classList.remove('is-copied');
      }, 1100);
    });
    multiButton.addEventListener('click', () => setMultiState(!multiCopyEnabled));
    controls.append(numberButton, multiButton);
    if (target.dataset.comparisonGroup) {
      const group = document.createElement('span');
      group.className = 'reference-control reference-control--group';
      group.textContent = target.dataset.comparisonGroup;
      group.setAttribute('aria-label', `Similarity group ${target.dataset.comparisonGroup}`);
      group.title = target.dataset.comparisonLabel || `Similarity group ${target.dataset.comparisonGroup}`;
      controls.append(group);
    }
    target.classList.add('has-reference-controls');
    target.append(controls);
  });

  const originalSpacing = new WeakMap();
  const pendingLayout = new Set();
  let layoutFrame;
  targets.forEach((target) => originalSpacing.set(target, {
    padding: target.style.getPropertyValue('padding-bottom'),
    paddingPriority: target.style.getPropertyPriority('padding-bottom'),
    minimum: target.style.getPropertyValue('min-height'),
    minimumPriority: target.style.getPropertyPriority('min-height')
  }));

  const placeGroupedControls = (target, controls) => {
    const bounds = target.getBoundingClientRect();
    const borderRight = target.offsetWidth - target.clientWidth - target.clientLeft;
    const borderBottom = target.offsetHeight - target.clientHeight - target.clientTop;
    const container = target.querySelector('[data-controls-container]');
    const containerStyle = container && getComputedStyle(container);
    const containerBounds = containerStyle && containerStyle.maxWidth !== 'none'
      ? container.getBoundingClientRect()
      : null;
    const contentLeft = containerBounds
      ? containerBounds.left + parseFloat(containerStyle.paddingLeft)
      : bounds.left + target.clientLeft;
    const contentRight = containerBounds
      ? containerBounds.right - parseFloat(containerStyle.paddingRight)
      : bounds.right - borderRight;
    const interactive = [...target.querySelectorAll('a,button,input,select,textarea,summary,[role="button"],video[controls],audio[controls],[data-controls-obstacle]')]
      .filter((element) => !controls.contains(element) && getComputedStyle(element).visibility !== 'hidden')
      .map((element) => element.getBoundingClientRect()).filter((rect) => rect.width && rect.height);
    const text = [];
    const walker = document.createTreeWalker(target, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (!node.textContent.trim() || controls.contains(node) || node.parentElement.closest('script,style')) continue;
      const range = document.createRange();
      range.selectNodeContents(node);
      text.push(...range.getClientRects());
    }
    target.querySelectorAll('i,svg').forEach((element) => {
      if (!controls.contains(element)) text.push(element.getBoundingClientRect());
    });
    const profiles = target.dataset.referenceSection === '100'
      ? [[1,48]]
      : bounds.height < 260
      ? [[5,48],[2,48],[3,48],[2,36],[3,36],[5,36],[2,32],[5,32]]
      : [[2,48],[3,48],[5,48],[2,36],[3,36],[5,36],[2,32],[5,32]];
    const overlaps = (x, y, width, height, rects) => rects.some((rect) =>
      bounds.left + x < rect.right + 5 && bounds.left + x + width > rect.left - 5 &&
      bounds.top + y < rect.bottom + 5 && bounds.top + y + height > rect.top - 5);
    for (const [columns, size] of profiles) {
      const rows = Math.ceil(controls.children.length / columns);
      const gap = size === 32 ? 4 : 6;
      const inset = size === 32 ? 0 : 4;
      const width = columns * size + (columns - 1) * gap;
      const height = rows * size + (rows - 1) * gap;
      const left = Math.max(contentLeft, 0) - bounds.left + inset;
      const right = Math.min(contentRight, window.innerWidth) - bounds.left - width - inset;
      const top = target.clientTop + inset;
      const bottom = bounds.height - borderBottom - height - inset;
      if (right < left || bottom < top) continue;
      const middle = (top + bottom) / 2;
      const center = (left + right) / 2;
      const positions = [[right,middle],[right,top],[right,bottom]];
      if (containerBounds) {
        const edgePositions = [];
        for (let y = top; y <= bottom; y += 24) edgePositions.push([right,y]);
        edgePositions.sort(([, first], [, second]) => Math.abs(first - middle) - Math.abs(second - middle));
        positions.push(...edgePositions);
      }
      positions.push([left,top],[left,middle],[left,bottom],[center,top],[center,bottom]);
      for (let y = top; y <= bottom; y += 24) {
        if (!containerBounds) positions.push([right,y]);
        positions.push([left,y],[center,y]);
      }
      if (bounds.height < 400) {
        for (let y = top; y <= bottom; y += 12) {
          for (let x = left; x <= right; x += 12) positions.push([x,y]);
        }
      }
      const position = target.dataset.referenceSection === '187'
        ? [right, middle]
        : positions.find(([x,y]) => !overlaps(x,y,width,height,interactive) && !overlaps(x,y,width,height,text));
      if (!position) continue;
      controls.style.setProperty('display', 'grid', 'important');
      controls.style.setProperty('gap', `${gap}px`, 'important');
      controls.style.setProperty('grid-template-columns', `repeat(${columns},${size}px)`, 'important');
      controls.style.setProperty('grid-template-rows', `repeat(${rows},${size}px)`, 'important');
      controls.style.setProperty('width', `${width}px`, 'important');
      controls.style.setProperty('height', `${height}px`, 'important');
      [...controls.children].forEach((control) => {
        ['width','height','min-width','min-height'].forEach((property) => control.style.setProperty(property, `${size}px`, 'important'));
        control.style.setProperty('padding', '0', 'important');
        control.style.setProperty('font-size', '16px', 'important');
      });
      controls.style.setProperty('position', 'absolute', 'important');
      const positioningParent = controls.offsetParent || target;
      const positioningBounds = positioningParent.getBoundingClientRect();
      controls.style.setProperty('top', `${position[1] + bounds.top - positioningBounds.top - positioningParent.clientTop}px`, 'important');
      controls.style.setProperty('left', `${position[0] + bounds.left - positioningBounds.left - positioningParent.clientLeft}px`, 'important');
      controls.style.setProperty('right', 'auto', 'important');
      controls.style.setProperty('bottom', 'auto', 'important');
      controls.style.setProperty('transform', 'none', 'important');
      controls.dataset.groupPlacement = 'clear';
      return true;
    }
    controls.dataset.groupPlacement = 'fallback';
    return false;
  };

  const placeControls = (target) => {
    const controls = target.querySelector(':scope > .reference-controls');
    if (!controls) return;
    const spacing = originalSpacing.get(target);
    target.style.setProperty('padding-bottom', spacing.padding, spacing.paddingPriority);
    target.style.setProperty('min-height', spacing.minimum, spacing.minimumPriority);
    if ((target.dataset.comparisonGroup || target.dataset.controlsLayout === 'clear') && placeGroupedControls(target, controls)) return;
    const bounds = target.getBoundingClientRect();
    const obstacles = [...target.querySelectorAll('a,button,input,select,textarea')]
      .filter((element) => !controls.contains(element) && getComputedStyle(element).visibility !== 'hidden')
      .map((element) => element.getBoundingClientRect())
      .filter((rect) => rect.width && rect.height);
    const right = Math.min(bounds.right, window.innerWidth) - bounds.left - 118;
    const left = Math.max(bounds.left, 0) - bounds.left + 16;
    const middle = Math.max(6, (bounds.height - 102) / 2);
    const bottom = Math.max(6, bounds.height - 114);
    const center = (bounds.width - 102) / 2;
    const positions = [
      [right, middle], [right, 12], [right, bottom],
      [left, 12], [left, middle], [left, bottom],
      [center, 12], [center, bottom]
    ];
    let position = positions.find(([x, y]) =>
      x >= 0 && x + 102 <= bounds.width && y >= 0 && y + 102 <= bounds.height &&
      !obstacles.some((rect) =>
        bounds.left + x < rect.right + 6 && bounds.left + x + 102 > rect.left - 6 &&
        bounds.top + y < rect.bottom + 6 && bounds.top + y + 102 > rect.top - 6
      )
    );
    if (!position) {
      // Reserve a tool row only when every overlay position would block a link or field.
      const padding = parseFloat(getComputedStyle(target).paddingBottom) || 0;
      target.style.setProperty('padding-bottom', `${padding + 120}px`, 'important');
      target.style.setProperty('min-height', `${bounds.height + 120}px`, 'important');
      position = [Math.max(0, right), target.getBoundingClientRect().height - 114];
    }
    controls.style.setProperty('position', 'absolute', 'important');
    const positioningParent = controls.offsetParent || target;
    const positioningBounds = positioningParent.getBoundingClientRect();
    controls.style.setProperty('top', `${position[1] + bounds.top - positioningBounds.top - positioningParent.clientTop}px`, 'important');
    controls.style.setProperty('left', `${position[0] + bounds.left - positioningBounds.left - positioningParent.clientLeft}px`, 'important');
    controls.style.setProperty('right', 'auto', 'important');
    controls.style.setProperty('bottom', 'auto', 'important');
    controls.style.setProperty('transform', 'none', 'important');
  };

  const scheduleLayout = (surfaces) => {
    surfaces.forEach((surface) => pendingLayout.add(surface));
    if (layoutFrame) return;
    layoutFrame = window.requestAnimationFrame(() => {
      layoutFrame = undefined;
      pendingLayout.forEach(placeControls);
      pendingLayout.clear();
    });
  };
  scheduleLayout(targets);
  window.addEventListener('resize', () => scheduleLayout(targets), { passive: true });
  window.addEventListener('load', () => scheduleLayout(targets), { once: true });
  if (document.fonts) document.fonts.ready.then(() => scheduleLayout(targets));
  targets.forEach((target) => target.querySelectorAll('img').forEach((image) => {
    if (!image.complete) image.addEventListener('load', () => scheduleLayout([target]), { once: true });
  }));
})();
