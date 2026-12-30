/* Study notes, taken from "Digital Marketing – Short & Easy Revision Notes".
   Every text pair is [English, Sinhala]. **word** marks a highlighted keyword. */
const P = (en, si) => ({ t: 'p', en: [en, si] });
const UL = (...items) => ({ t: 'ul', items });
const OL = (...items) => ({ t: 'ol', items });
const TB = (head, rows) => ({ t: 'table', head, rows });
const VIS = (name) => ({ t: 'visual', name });
const H = (en, si) => ({ t: 'h', en: [en, si] });
const EX = (...blocks) => ({ t: 'example', blocks });
const TIP = (en, si) => ({ t: 'tip', en: [en, si] });

const TOPICS = [
{
  icon: '📱', short: 'Digital vs Traditional',
  title: ['Digital Marketing vs Traditional Marketing', 'Digital Marketing සහ Traditional Marketing අතර වෙනස'],
  definition: ['**Digital marketing** is planning, carrying out and evaluating marketing activities using **digital technologies and data** to build customer relationships and achieve business goals.',
    '**Digital marketing** කියන්නේ **digital technology සහ data** පාවිච්චි කරලා marketing වැඩ plan කිරීම, ක්‍රියාත්මක කිරීම සහ ඇගයීමයි. අරමුණ customers සමඟ සම්බන්ධතා ගොඩනැගීම සහ business goals ඉටු කරගැනීමයි.'],
  blocks: [
    P('**Traditional marketing** is promoting products through older, mainly **offline** channels such as television, radio, newspapers, magazines and printed leaflets.',
      '**Traditional marketing** කියන්නේ television, radio, පුවත්පත්, සඟරා සහ මුද්‍රිත පත්‍රිකා වැනි පැරණි, ප්‍රධාන වශයෙන් **offline** ක්‍රම හරහා භාණ්ඩ ප්‍රවර්ධනය කිරීමයි.'),
    VIS('compare'),
    H('Side-by-side comparison', 'දෙක සංසන්දනය'),
    TB([['Feature','ලක්ෂණය'], 'Traditional', 'Digital'], [
      [['**Communication**','**Communication** (සන්නිවේදනය)'], ['Mostly one-way (TV, print, radio).','බොහෝවිට එක් පැත්තකට පමණයි (TV, print, radio).'], ['Two-way: comments, messages, reviews.','දෙපැත්තටම: comments, messages, reviews.']],
      [['**Reach**','**Reach** (ළඟා වීම)'], ['Often a mass audience; may be geographically limited.','බොහෝවිට පොදු විශාල පිරිසක්; ප්‍රදේශයකට සීමා විය හැක.'], ['Can reach global audiences and target specific groups.','ලෝකය පුරා යන්නත්, නිශ්චිත කණ්ඩායම් target කරන්නත් පුළුවන්.']],
      [['**Measurement**','**Measurement** (මැනීම)'], ['Feedback can be slow and difficult to measure.','Feedback ලැබීම මන්දගාමීයි, මැනීම අමාරුයි.'], ['Real-time data: clicks, visits, engagement and sales.','Real-time data: clicks, visits, engagement සහ sales.']],
      [['**Cost**','**Cost** (වියදම)'], ['Often high fixed media costs.','බොහෝවිට ඉහළ ස්ථාවර media වියදම්.'], ['Flexible budgets, e.g. pay-per-click.','නම්‍යශීලී budget, උදා: pay-per-click.']],
      [['**Personalisation**','**Personalisation**'], ['Usually general messages.','සාමාන්‍යයෙන් හැමෝටම එකම පණිවිඩය.'], ['Messages can be tailored using customer data.','Customer data පාවිච්චි කරලා පණිවිඩ ගැළපිය හැක.']],
      [['**Speed**','**Speed** (වේගය)'], ['Changes may take more time.','වෙනස් කිරීම්වලට වැඩි කාලයක් යා හැක.'], ['Campaigns can be adjusted quickly.','Campaigns ඉක්මනින් වෙනස් කළ හැක.']]
    ]),
    EX(P('A newspaper advertisement is **traditional marketing**. An Instagram advertisement promoting the same product is **digital marketing**.',
      'පුවත්පත් දැන්වීමක් **traditional marketing**. එම භාණ්ඩයම ප්‍රවර්ධනය කරන Instagram දැන්වීමක් **digital marketing**.')),
    H('Advantages of digital marketing', 'Digital marketing වල වාසි'),
    UL(['**Wider reach**: connect with customers in different locations.','**Wider reach**: විවිධ ප්‍රදේශවල customers සමඟ සම්බන්ධ විය හැක.'],
      ['**Targeting**: reach people by interests, location and behaviour.','**Targeting**: රුචිකත්ව, ස්ථානය සහ හැසිරීම අනුව මිනිසුන් වෙත යා හැක.'],
      ['**Measurable**: track clicks, views, engagement and sales.','**Measurable**: clicks, views, engagement සහ sales මැනිය හැක.'],
      ['**Interactive**: customers can comment, ask questions and give feedback.','**Interactive**: customers ට comment කරන්න, ප්‍රශ්න අහන්න, feedback දෙන්න පුළුවන්.'],
      ['**Flexible**: change the advertisement or budget based on results.','**Flexible**: ප්‍රතිඵල අනුව දැන්වීම හෝ budget වෙනස් කළ හැක.'])
  ],
  points: [['**Traditional** = offline and often one-way.','**Traditional** = offline, බොහෝවිට one-way.'],
    ['**Digital** = online, interactive and measurable.','**Digital** = online, interactive සහ measurable.'],
    ['Compare using: communication, reach, measurement, cost, personalisation, speed.','සංසන්දනයට: communication, reach, measurement, cost, personalisation, speed.']]
},
{
  icon: '🧭', short: 'SOSTAC',
  title: ['SOSTAC Framework', 'SOSTAC Framework (සැලසුම් රාමුව)'],
  definition: ['**SOSTAC** is a **planning framework** used to organise a digital marketing campaign. It has **six stages**.',
    '**SOSTAC** කියන්නේ digital marketing campaign එකක් සංවිධානය කරන්න පාවිච්චි කරන **planning framework** එකක්. එහි **අදියර හයක්** තියෙනවා.'],
  blocks: [
    VIS('sostac'),
    TB([['Stage','අදියර'], ['Main question','ප්‍රධාන ප්‍රශ්නය'], ['What it means','තේරුම']], [
      ['**S** – Situation', ['Where are we now?','අපි දැන් ඉන්නේ කොහෙද?'], ['Study the business, customers, competitors and current digital presence.','Business, customers, competitors සහ දැනට තියෙන digital presence අධ්‍යයනය කිරීම.']],
      ['**O** – Objectives', ['Where do we want to go?','අපිට යන්න ඕන කොහෙටද?'], ['Set clear SMART goals.','පැහැදිලි SMART goals සැකසීම.']],
      ['**S** – Strategy', ['How will we get there?','එතැනට යන්නේ කොහොමද?'], ['Choose target audience, value proposition and overall approach.','Target audience, value proposition සහ සමස්ත ප්‍රවේශය තෝරාගැනීම.']],
      ['**T** – Tactics', ['Which tools will we use?','මොන tools පාවිච්චි කරනවද?'], ['Choose channels and content: social media, SEO, email, video or ads.','Channels සහ content තේරීම: social media, SEO, email, video හෝ ads.']],
      ['**A** – Action', ['Who does what and when?','කවුද මොකක්ද කවදාද කරන්නේ?'], ['Assign people, tasks, budget and timeline.','පුද්ගලයින්, වැඩ, budget සහ timeline වෙන් කිරීම.']],
      ['**C** – Control', ['How do we measure success?','සාර්ථකත්වය මනින්නේ කොහොමද?'], ['Check KPIs, analyse results and improve the campaign.','KPIs පරීක්ෂා කර, ප්‍රතිඵල විශ්ලේෂණය කර, campaign එක වැඩිදියුණු කිරීම.']]
    ]),
    H('Easy example: online cake shop', 'සරල උදාහරණය: online cake shop එකක්'),
    EX(UL(['**Situation:** Few people know the shop.','**Situation:** කඩය ගැන දන්නේ ටික දෙනයි.'],
      ['**Objectives:** Increase online orders by 15% in two months.','**Objectives:** මාස දෙකකින් online orders 15% කින් වැඩි කිරීම.'],
      ['**Strategy:** Target local customers who buy cakes for events.','**Strategy:** උත්සවවලට cake ගන්න ප්‍රදේශයේ customers target කිරීම.'],
      ['**Tactics:** Instagram videos, Facebook ads and WhatsApp ordering.','**Tactics:** Instagram videos, Facebook ads සහ WhatsApp ordering.'],
      ['**Action:** Staff prepare posts and manage orders each week.','**Action:** සේවකයින් සතිපතා posts හදලා orders කළමනාකරණය කරනවා.'],
      ['**Control:** Check clicks, orders and cost per order every week.','**Control:** සතිපතා clicks, orders සහ cost per order පරීක්ෂා කිරීම.']))
  ],
  points: [['**Memory trick:** Situation → Objectives → Strategy → Tactics → Action → Control.','**මතක තබාගන්න:** Situation → Objectives → Strategy → Tactics → Action → Control.'],
    ['**Strategy** is the overall approach; **Tactics** are the channels and tools.','**Strategy** යනු සමස්ත ප්‍රවේශයයි; **Tactics** යනු channels සහ tools ය.'],
    ['**Control** means checking KPIs and improving.','**Control** යනු KPIs පරීක්ෂා කර වැඩිදියුණු කිරීමයි.']]
},
{
  icon: '🎯', short: 'SMART',
  title: ['SMART Objectives', 'SMART Objectives (පැහැදිලි ඉලක්ක)'],
  definition: ['**SMART** helps a business set **clear goals that can be measured**.',
    '**SMART** ක්‍රමය business එකකට **මැනිය හැකි පැහැදිලි ඉලක්ක** සකසන්න උදව් වෙනවා.'],
  blocks: [
    VIS('smart'),
    TB([['Letter','අකුර'], ['Meaning','අර්ථය'], ['Simple explanation','සරල පැහැදිලි කිරීම']], [
      ['**S**', '**Specific**', ['Clearly say what you want to achieve.','ඔයාට ලබාගන්න ඕන දේ පැහැදිලිව කියන්න.']],
      ['**M**', '**Measurable**', ['Use a number or measure to check progress.','ප්‍රගතිය බලන්න ඉලක්කමක් හෝ මිනුමක් යොදන්න.']],
      ['**A**', '**Achievable**', ['Make sure the goal is realistic.','ඉලක්කය ළඟා කරගත හැකි, යථාර්ථවාදී එකක් විය යුතුයි.']],
      ['**R**', '**Relevant**', ['Make sure it supports the business goal.','එය business goal එකට උදව් විය යුතුයි.']],
      ['**T**', '**Time-bound**', ['Set a deadline.','අවසන් දිනයක් (deadline) තියන්න.']]
    ]),
    H('Weak vs SMART objective', 'දුර්වල සහ SMART objective'),
    EX(P('**Weak:** "Get more customers."','**දුර්වල:** "වැඩිපුර customers ලා ගන්න."'),
      P('**SMART:** "Increase online orders by 20% within three months through Instagram and Facebook advertising."',
        '**SMART:** "Instagram සහ Facebook advertising හරහා මාස තුනක් ඇතුළත online orders 20% කින් වැඩි කිරීම."')),
    H('How to write a SMART objective in an exam', 'විභාගයේදී SMART objective එකක් ලියන හැටි'),
    OL(['**State the result:** increase sales, website visits or followers.','**ප්‍රතිඵලය කියන්න:** sales, website visits හෝ followers වැඩි කිරීම.'],
      ['**Add a number:** 10%, 100 orders, 2,000 visits.','**ඉලක්කමක් එක් කරන්න:** 10%, orders 100, visits 2,000.'],
      ['**Add a deadline:** within six weeks or three months.','**Deadline එකක් දෙන්න:** සති හයක් හෝ මාස තුනක් ඇතුළත.'],
      ['**Mention a suitable method** if needed: social media ads or email campaigns.','අවශ්‍ය නම් **ක්‍රමයක්** සඳහන් කරන්න: social media ads හෝ email campaigns.'])
  ],
  points: [['**S**pecific, **M**easurable, **A**chievable, **R**elevant, **T**ime-bound.','**S**pecific, **M**easurable, **A**chievable, **R**elevant, **T**ime-bound.'],
    ['A good exam objective always has a **number** and a **deadline**.','හොඳ exam objective එකක **ඉලක්කමක්** සහ **deadline** එකක් තිබිය යුතුයි.']]
},
{
  icon: '📣', short: 'Owned, Earned, Paid',
  title: ['Owned, Earned & Paid Media', 'Owned, Earned සහ Paid Media'],
  definition: ['**Owned media** is what the business controls, **earned media** is exposure gained from other people, and **paid media** is promotion the business pays for.',
    '**Owned media** යනු business එක පාලනය කරන channels; **earned media** යනු අනිත් අයගෙන් ලැබෙන ප්‍රචාරය; **paid media** යනු business එක මුදල් ගෙවා කරන ප්‍රචාරයයි.'],
  blocks: [
    VIS('media'),
    TB([['Type','වර්ගය'], ['Meaning','තේරුම'], ['Examples','උදාහරණ']], [
      ['**Owned Media**', ['Channels the business controls.','Business එක පාලනය කරන channels.'], ['Company website, blog, mobile app, email list.','Company website, blog, mobile app, email list.']],
      ['**Earned Media**', ['Exposure gained from other people; not directly bought as an ad.','අනිත් අයගෙන් ලැබෙන ප්‍රචාරය; ad එකක් ලෙස කෙලින්ම මිලට ගත්තේ නැහැ.'], ['Customer reviews, shares, word-of-mouth, press coverage.','Customer reviews, shares, word-of-mouth, press coverage.']],
      ['**Paid Media**', ['Promotion the business pays for.','Business එක මුදල් ගෙවන ප්‍රචාරය.'], ['Facebook/Instagram ads, paid search ads, display banners.','Facebook/Instagram ads, paid search ads, display banners.']]
    ]),
    EX(P('A bakery posts a cake on its own Instagram page (**owned**). A customer shares and recommends it (**earned**). The bakery pays to promote the post (**paid**).',
      'Bakery එකක් තමන්ගේ Instagram page එකේ cake එකක් post කරනවා (**owned**). Customer කෙනෙක් ඒක share කරලා නිර්දේශ කරනවා (**earned**). Bakery එක ඒ post එක promote කරන්න මුදල් ගෙවනවා (**paid**).')),
    H('Why combine them?', 'තුනම එකට යොදන්නේ ඇයි?'),
    UL(['Reach people in **different ways**.','**විවිධ ක්‍රමවලින්** මිනිසුන් වෙත යාමට.'],
      ['Build **trust**.','**විශ්වාසය** ගොඩනැගීමට.'],
      ['Keep the message **consistent**.','පණිවිඩය **එකම විදිහට** තබාගැනීමට.'])
  ],
  points: [['**Owned** = control it. **Earned** = others talk about you. **Paid** = pay to promote.','**Owned** = ඔයා පාලනය කරනවා. **Earned** = අනිත් අය ඔයා ගැන කතා කරනවා. **Paid** = ප්‍රචාරයට ගෙවනවා.'],
    ['The same post can move from **owned** to **earned** (shared) and **paid** (boosted).','එකම post එක **owned** සිට **earned** (share) සහ **paid** (boost) විය හැක.']]
},
{
  icon: '🛤️', short: 'Customer Journey',
  title: ['Customer Journey', 'Customer Journey (පාරිභෝගික ගමන)'],
  definition: ['The **customer journey** is the steps a person goes through when interacting with a business, from **first discovering it** to **buying** and **staying connected**.',
    '**Customer journey** යනු කෙනෙක් business එකක් **මුලින්ම දැනගැනීමේ** සිට **මිලදී ගැනීම** සහ **දිගටම සම්බන්ධව සිටීම** දක්වා යන පියවරයි.'],
  blocks: [
    VIS('journey'),
    H('Example: buying a phone', 'උදාහරණය: phone එකක් මිලදී ගැනීම'),
    TB([['Stage','අදියර'], ['Meaning','තේරුම'], ['Phone example','Phone උදාහරණය']], [
      ['**1. Plan**', ['Business sets goals and understands its audience.','Business එක goals සකසා audience තේරුම් ගන්නවා.'], ['Phone shop identifies young customers and their needs.','Phone shop එක තරුණ customers ලා සහ ඔවුන්ගේ අවශ්‍යතා හඳුනාගන්නවා.']],
      ['**2. Reach**', ['Make people aware and attract visitors.','මිනිසුන් දැනුවත් කර visitors ආකර්ෂණය කිරීම.'], ['Customer sees a phone video or advertisement.','Customer phone video එකක් හෝ ad එකක් දකිනවා.']],
      ['**3. Act**', ['Encourage interest and interaction.','උනන්දුව සහ interaction දිරිගැන්වීම.'], ['Customer visits the website and compares phone features.','Customer website එකට ගිහින් phone features සංසන්දනය කරනවා.']],
      ['**4. Convert**', ['Customer completes the action or purchase.','Customer action එක හෝ මිලදී ගැනීම සම්පූර්ණ කරනවා.'], ['Customer orders the phone online.','Customer online phone එක order කරනවා.']],
      ['**5. Engage**', ['Keep the customer and encourage repeat business.','Customer රඳවාගෙන නැවත මිලදී ගැනීම් දිරිගැන්වීම.'], ['Shop sends support information or a follow-up offer.','Shop එක support තොරතුරු හෝ follow-up offer එකක් යවනවා.']]
    ]),
    P('The journey is a **repeating cycle**: customer **feedback** can help the business plan better next time.',
      'මෙය **නැවත නැවත සිදුවන චක්‍රයක්**: customer **feedback** මගින් ඊළඟ වතාවේ වඩා හොඳින් plan කළ හැක.')
  ],
  points: [['**Plan → Reach → Act → Convert → Engage**.','**Plan → Reach → Act → Convert → Engage**.'],
    ['**Act** is interest and interaction; **Convert** is the completed purchase or action.','**Act** යනු උනන්දුව සහ interaction; **Convert** යනු සම්පූර්ණ කළ මිලදී ගැනීමයි.']]
},
{
  icon: '🔍', short: 'Campaign Research',
  title: ['Campaign Marketing Research', 'Campaign Marketing Research (පර්යේෂණ)'],
  definition: ['**Campaign research** means collecting and studying information about **customers, competitors and the market** **before** planning a campaign.',
    '**Campaign research** යනු campaign එකක් plan කිරීමට **පෙර** **customers, competitors සහ market** ගැන තොරතුරු එකතු කර අධ්‍යයනය කිරීමයි.'],
  blocks: [
    VIS('research'),
    H('A. Primary research', 'A. Primary research'),
    P('**New information** collected **directly by the business** for its own purpose.','Business එක තමන්ගේම අරමුණ සඳහා **කෙලින්ම** එකතු කරන **අලුත් තොරතුරු**.'),
    UL(['**Surveys and polls**: ask customers questions.','**Surveys සහ polls**: customers ගෙන් ප්‍රශ්න ඇසීම.'],
      ['**Interviews and focus groups**: talk directly with customers.','**Interviews සහ focus groups**: customers සමඟ කෙලින්ම කතා කිරීම.'],
      ['**Own website and social analytics**: study customer activity.','**තමන්ගේ website සහ social analytics**: customer ක්‍රියාකාරකම් අධ්‍යයනය.'],
      ['**A/B tests and usability testing**: test what works better.','**A/B tests සහ usability testing**: වඩා හොඳින් වැඩ කරන දේ පරීක්ෂා කිරීම.']),
    H('B. Secondary research', 'B. Secondary research'),
    P('Information that **already exists** and was **collected by someone else**.','**දැනටමත් තියෙන**, **වෙනත් කෙනෙක් එකතු කළ** තොරතුරු.'),
    UL(['Industry and market **reports**.','Industry සහ market **reports**.'],
      ['**Platform insights** from Meta, TikTok or YouTube.','Meta, TikTok හෝ YouTube වල **platform insights**.'],
      ['**Google Trends** and keyword tools.','**Google Trends** සහ keyword tools.'],
      ['**Competitor content** and customer reviews.','**Competitors ගේ content** සහ customer reviews.']),
    TB(['Primary Research', 'Secondary Research'], [
      [['Collect new information yourself.','අලුත් තොරතුරු ඔයාම එකතු කරනවා.'], ['Use information that already exists.','දැනටමත් තියෙන තොරතුරු පාවිච්චි කරනවා.']],
      [['Example: your own customer survey.','උදා: ඔයාගේම customer survey එක.'], ['Example: an industry report.','උදා: industry report එකක්.']]
    ]),
    H('Audience research: what should a business understand?', 'Audience research: business එකක් තේරුම් ගත යුතු දේ'),
    TB([['Type','වර්ගය'], ['What to study','අධ්‍යයනය කළ යුතු දේ']], [
      ['**Demographic**', ['Age, gender, income and education.','වයස, ස්ත්‍රී/පුරුෂ භාවය, ආදායම, අධ්‍යාපනය.']],
      ['**Geographic**', ['Region, location, urban or rural area and language.','පළාත, ස්ථානය, නාගරික හෝ ග්‍රාමීය බව, භාෂාව.']],
      ['**Psychographic**', ['Values, interests and lifestyle.','වටිනාකම්, රුචිකත්ව, ජීවන රටාව.']],
      ['**Behavioural**', ['Buying habits, purchase history and platform use.','මිලදී ගැනීමේ පුරුදු, purchase history, platform භාවිතය.']]
    ]),
    TIP('Combine **quantitative** data (how many?) with **qualitative** insight (why?).','**Quantitative** data (කීයද?) සහ **qualitative** insight (ඇයි?) දෙකම එකට යොදන්න.'),
    H('In Sri Lanka, consider', 'ශ්‍රී ලංකාවේදී සලකා බලන්න'),
    EX(UL(['**Language**, **festivals** and **local culture**.','**භාෂාව**, **උත්සව** සහ **දේශීය සංස්කෘතිය**.'],
      ['Differences in **urban and rural access**.','**නාගරික සහ ග්‍රාමීය access** වල වෙනස්කම්.'],
      ['Use **respectful content**.','**ගෞරවාන්විත content** යොදන්න.'],
      ['Gain **consent** when collecting information.','තොරතුරු එකතු කරන විට **අවසරය (consent)** ගන්න.']))
  ],
  points: [['**Primary** = collect it yourself. **Secondary** = existing information.','**Primary** = ඔයාම එකතු කරන තොරතුරු. **Secondary** = දැනටමත් තියෙන තොරතුරු.'],
    ['Remember the four audience types: **Demographic, Geographic, Psychographic, Behavioural**.','Audience වර්ග හතර මතක තබාගන්න: **Demographic, Geographic, Psychographic, Behavioural**.']]
},
{
  icon: '👂', short: 'Social Listening',
  title: ['Social Listening', 'Social Listening (සමාජ මාධ්‍ය කතාබහ නිරීක්ෂණය)'],
  definition: ['**Social listening** means **monitoring online conversations**, comments, mentions and trends about a brand, product or topic to **understand what people think**.',
    '**Social listening** යනු brand, product හෝ මාතෘකාවක් ගැන **online කතාබහ**, comments, mentions සහ trends නිරීක්ෂණය කර **මිනිසුන් හිතන දේ තේරුම් ගැනීමයි**.'],
  blocks: [
    VIS('listening'),
    H('Four key techniques', 'ප්‍රධාන ක්‍රම හතර'),
    TB([['Technique','ක්‍රමය'], ['Simple meaning','සරල තේරුම'], ['Example','උදාහරණය']], [
      ['**Keyword monitoring**', ['Track brand, product and campaign words.','Brand, product සහ campaign වචන track කිරීම.'], ['Search mentions of the brand name.','Brand නම සඳහන් වන තැන් සෙවීම.']],
      ['**Hashtag & trend monitoring**', ['Follow popular hashtags and rising topics.','ජනප්‍රිය hashtags සහ නැගී එන මාතෘකා අනුගමනය.'], ['Notice a trending product topic.','Trend වන product මාතෘකාවක් දැකීම.']],
      ['**Sentiment analysis**', ['Group comments as positive, neutral or negative.','Comments positive, neutral හෝ negative ලෙස කාණ්ඩ කිරීම.'], ['Find out whether customers like the delivery service.','Delivery service එකට customers කැමතිද බැලීම.']],
      ['**Competitor benchmarking / community observation**', ['Compare competitors and read community discussions.','Competitors සංසන්දනය කර community discussions කියවීම.'], ['Compare reviews and read group comments.','Reviews සංසන්දනය කර group comments කියවීම.']]
    ]),
    H('Why is social listening useful?', 'Social listening වැදගත් ඇයි?'),
    UL(['Understand customer **opinions and needs**.','Customers ගේ **අදහස් සහ අවශ්‍යතා** තේරුම් ගැනීම.'],
      ['Find **complaints** and solve problems early.','**පැමිණිලි** හඳුනාගෙන ප්‍රශ්න ඉක්මනින් විසඳීම.'],
      ['Identify new **trends** and campaign opportunities.','අලුත් **trends** සහ campaign අවස්ථා හඳුනාගැනීම.'],
      ['Compare customer reactions with **competitors**.','**Competitors** සමඟ customer ප්‍රතිචාර සංසන්දනය.'],
      ['Improve **products, customer service and marketing messages**.','**Products, customer service සහ marketing messages** වැඩිදියුණු කිරීම.']),
    H('Tools mentioned in the lecture', 'Lecture එකේ සඳහන් tools'),
    UL(['**Meta Business Suite**','**Meta Business Suite**'], ['**Google Trends**','**Google Trends**'], ['**Hootsuite**','**Hootsuite**'], ['**Sprout Social**','**Sprout Social**'], ['**Brandwatch**','**Brandwatch**'])
  ],
  points: [['Four techniques: **keywords, hashtags/trends, sentiment, competitor/community**.','ක්‍රම හතර: **keywords, hashtags/trends, sentiment, competitor/community**.'],
    ['**Sentiment** has three groups: positive, neutral, negative.','**Sentiment** කාණ්ඩ තුනයි: positive, neutral, negative.']]
},
{
  icon: '🧮', short: 'Calculations',
  title: ['CTR, CPR & Other Campaign Calculations', 'CTR, CPR සහ අනිත් Campaign ගණනය කිරීම්'],
  definition: ['**Campaign metrics** are calculated values that show how well a campaign performed for its impressions, clicks, results and spend.',
    '**Campaign metrics** යනු impressions, clicks, results සහ වියදම අනුව campaign එක කොතරම් හොඳින් ක්‍රියා කළාද පෙන්වන ගණනය කළ අගයන්.'],
  blocks: [
    TIP('Always write the **formula → substitute the numbers → calculate → final answer**.','හැමවිටම **formula → ඉලක්කම් ආදේශ කරන්න → ගණනය කරන්න → අවසන් පිළිතුර** ලෙස ලියන්න.'),
    TB([['Metric','Metric'], ['Formula','සූත්‍රය'], ['What it tells us','එයින් කියන දේ']], [
      ['**CTR**', '(Clicks ÷ Impressions) × 100', ['Percentage of impressions that led to clicks.','Click බවට පත් වූ impressions ප්‍රතිශතය.']],
      ['**CPC**', 'Ad spend ÷ Clicks', ['Average cost for one click.','එක් click එකක සාමාන්‍ය වියදම.']],
      ['**CPR / CPA**', 'Ad spend ÷ Results', ['Average cost for each result, e.g. order or acquisition.','එක් result එකක (උදා: order) සාමාන්‍ය වියදම.']],
      ['**Conversion Rate**', '(Orders or conversions ÷ Clicks) × 100', ['Percentage of clicks that became conversions.','Conversion බවට පත් වූ clicks ප්‍රතිශතය.']],
      ['**Engagement Rate**', '(Interactions ÷ Reach) × 100', ['Percentage of reached people who interacted.','ළඟා වූ අයගෙන් interact කළ අයගේ ප්‍රතිශතය.']],
      ['**ROAS**', 'Revenue ÷ Ad spend', ['Revenue generated for each unit of ad spend.','වියදම් කළ සෑම ඒකකයකටම ලැබුණු ආදායම.']]
    ]),
    H('Worked example', 'විසඳූ උදාහරණය'),
    P('**Given:** Impressions = 10,000; Clicks = 500; Ad spend = Rs. 5,000; Orders = 25; Revenue = Rs. 20,000.',
      '**දී ඇති දත්ත:** Impressions = 10,000; Clicks = 500; Ad spend = Rs. 5,000; Orders = 25; Revenue = Rs. 20,000.'),
    VIS('funnel'),
    EX(UL(['**CTR** = (500 ÷ 10,000) × 100 = **5%**','**CTR** = (500 ÷ 10,000) × 100 = **5%**'],
      ['**CPC** = 5,000 ÷ 500 = **Rs. 10**','**CPC** = 5,000 ÷ 500 = **Rs. 10**'],
      ['**CPR** = 5,000 ÷ 25 = **Rs. 200 per order**','**CPR** = 5,000 ÷ 25 = **order එකකට Rs. 200**'],
      ['**Conversion Rate** = (25 ÷ 500) × 100 = **5%**','**Conversion Rate** = (25 ÷ 500) × 100 = **5%**'],
      ['**ROAS** = 20,000 ÷ 5,000 = **4** (Rs. 4 revenue for each Rs. 1 spent).','**ROAS** = 20,000 ÷ 5,000 = **4** (වියදම් කළ Rs. 1කට Rs. 4ක ආදායමක්).'])),
    TIP('**CPR** means **Cost Per Result**. If the result is an order, divide ad spend by the number of orders. **CPA** usually refers to **cost per acquisition**.',
      '**CPR** යනු **Cost Per Result**. Result එක order එකක් නම් ad spend එක orders ගණනින් බෙදන්න. **CPA** යනු සාමාන්‍යයෙන් **cost per acquisition**.'),
    { t: 'calculator' }
  ],
  points: [['**Engagement Rate** divides by **Reach**; **CTR** divides by **Impressions**.','**Engagement Rate** බෙදන්නේ **Reach** වලින්; **CTR** බෙදන්නේ **Impressions** වලින්.'],
    ['**Conversion Rate** divides by **Clicks**.','**Conversion Rate** බෙදන්නේ **Clicks** වලින්.'],
    ['**ROAS** is a ratio (revenue ÷ spend), so do not multiply by 100.','**ROAS** අනුපාතයක් (revenue ÷ spend); 100න් ගුණ නොකරන්න.']]
},
{
  icon: '🧪', short: 'A/B Testing',
  title: ['A/B Testing', 'A/B Testing (අනුවාද දෙකක් පරීක්ෂා කිරීම)'],
  definition: ['**A/B testing** is comparing **two versions** of one marketing item to find **which version performs better**.',
    '**A/B testing** යනු එක marketing item එකක **අනුවාද දෙකක්** සංසන්දනය කර **වඩා හොඳින් ක්‍රියා කරන්නේ කුමක්ද** සොයාගැනීමයි.'],
  blocks: [
    VIS('ab'),
    H('Steps in A/B testing', 'A/B testing පියවර'),
    OL(['Choose **one item** to test: image, headline or button.','පරීක්ෂා කිරීමට **එක දෙයක්** තෝරන්න: image, headline හෝ button.'],
      ['Create **Version A** and **Version B**. Change only **ONE** thing.','**Version A** සහ **Version B** හදන්න. වෙනස් කරන්නේ **එක** දෙයක් පමණයි.'],
      ['Split the audience **randomly** into two groups.','Audience එක **අහඹු ලෙස** කණ්ඩායම් දෙකකට බෙදන්න.'],
      ['Choose the **success measure before** the test, such as CTR or conversion rate.','Test එකට **පෙර success measure** එක (CTR හෝ conversion rate) තෝරන්න.'],
      ['Run the test **long enough** to collect enough data.','ප්‍රමාණවත් data ලැබෙන තරම් **කාලයක්** test එක කරන්න.'],
      ['**Compare** results, keep the better version and test the next idea.','ප්‍රතිඵල **සංසන්දනය** කර, හොඳ version එක තබාගෙන, ඊළඟ අදහස test කරන්න.']),
    EX(P('An online shop tests two advertisement **headlines**. Group 1 sees Headline A and Group 2 sees Headline B. If B gets a better result on the **chosen measure**, the business can use B.',
      'Online shop එකක් ad **headlines** දෙකක් test කරනවා. Group 1 ට Headline A, Group 2 ට Headline B පෙනෙනවා. **තෝරාගත් මිනුම** අනුව B හොඳ නම් business එකට B පාවිච්චි කළ හැක.')),
    H('Benefits', 'වාසි'),
    UL(['Helps identify **which version works better**.','**වඩා හොඳ version එක** හඳුනාගැනීමට උදව් වෙයි.'],
      ['Can improve **clicks, engagement and conversions**.','**Clicks, engagement සහ conversions** වැඩි කළ හැක.'],
      ['Supports decisions using **evidence** instead of guesses.','අනුමාන වෙනුවට **සාක්ෂි** මත තීරණ ගැනීමට උදව් වෙයි.'],
      ['Can reduce **wasted campaign spending**.','**නාස්තිවන campaign වියදම** අඩු කළ හැක.']),
    TIP('**Exam warning:** Do not change many things at once. If the image, headline and button all change, it is difficult to know which change caused the result.',
      '**විභාග අවවාදයයි:** එකවර දේවල් ගොඩක් වෙනස් කරන්න එපා. Image, headline, button තුනම වෙනස් කළොත් ප්‍රතිඵලයට හේතුව කුමක්දැයි දැනගැනීම අමාරුයි.')
  ],
  points: [['**Compare A and B → change one thing → measure → choose the winner.**','**A සහ B සංසන්දනය → එක දෙයක් වෙනස් කිරීම → මැනීම → ජයග්‍රාහකයා තේරීම.**'],
    ['Split the audience **randomly** and fix the success measure **before** testing.','Audience **random** ලෙස බෙදා, success measure එක test එකට **පෙර** තීරණය කරන්න.']]
},
{
  icon: '🏁', short: 'Quick Revision',
  title: ['Quick Exam Revision', 'විභාගයට ඉක්මන් Revision'],
  definition: ['A **one-page summary** of the key points from all topics, plus a method for answering **scenario questions**.',
    'සියලු topics වල ප්‍රධාන කරුණු **කෙටි සාරාංශයක්** සහ **scenario questions** වලට පිළිතුරු ලියන ක්‍රමය.'],
  blocks: [
    TB([['Heading','මාතෘකාව'], ['Remember these key points','මතක තබාගත යුතු කරුණු']], [
      ['**Digital vs Traditional**', ['Communication, reach, measurement, cost, personalisation, speed.','Communication, reach, measurement, cost, personalisation, speed.']],
      ['**SOSTAC**', 'Situation, Objectives, Strategy, Tactics, Action, Control.'],
      ['**SMART**', 'Specific, Measurable, Achievable, Relevant, Time-bound.'],
      ['**Owned / Earned / Paid**', ['Control it / others talk about you / pay to promote.','ඔයා පාලනය කරනවා / අනිත් අය කතා කරනවා / ප්‍රචාරයට ගෙවනවා.']],
      ['**Customer Journey**', 'Plan, Reach, Act, Convert, Engage.'],
      ['**Campaign Research**', ['Primary = collect yourself; Secondary = existing information.','Primary = ඔයාම එකතු කිරීම; Secondary = තියෙන තොරතුරු.']],
      ['**Social Listening**', 'Keywords, hashtags/trends, sentiment, competitor/community.'],
      ['**Calculations**', ['CTR, CPC, CPR/CPA, conversion rate; show formula and working.','CTR, CPC, CPR/CPA, conversion rate; formula සහ ගණනය පෙන්වන්න.']],
      ['**A/B Testing**', ['Compare A and B; change one thing; measure; choose winner.','A සහ B සංසන්දනය; එක දෙයක් වෙනස් කිරීම; මැනීම; ජයග්‍රාහකයා තේරීම.']]
    ]),
    H('How to answer scenario questions', 'Scenario questions වලට පිළිතුරු ලියන හැටි'),
    VIS('answer'),
    OL(['**Identify** the business problem.','Business ප්‍රශ්නය **හඳුනාගන්න**.'],
      ['**Choose** the correct concept or framework.','නිවැරදි concept හෝ framework එක **තෝරන්න**.'],
      ['**Explain** the point in simple words.','කරුණ සරල වචනවලින් **පැහැදිලි කරන්න**.'],
      ['**Apply** it to the business with an example.','උදාහරණයක් සමඟ business එකට **යොදන්න**.'],
      ['**Add** a result or benefit.','ප්‍රතිඵලයක් හෝ වාසියක් **එක් කරන්න**.']),
    TIP('These revision notes are simplified study notes based on your lecture PDFs, not additional official lecture material.',
      'මේවා ඔයාගේ lecture PDFs මත පදනම් වූ සරල කළ study notes; අමතර නිල lecture material නොවේ.')
  ],
  points: [['How to study: read one heading at a time, understand the **bold words**, remember the examples, and practise explaining in your own words.','ඉගෙනගන්නා හැටි: වරකට එක heading එකක් කියවන්න, **bold වචන** තේරුම් ගන්න, උදාහරණ මතක තබාගන්න, ඔයාගේම වචනවලින් පැහැදිලි කරන්න පුහුණු වෙන්න.']]
}
];
