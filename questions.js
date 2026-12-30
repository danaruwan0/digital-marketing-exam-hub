/* 100 questions, 10 per topic.
   Q(difficulty, [question EN, SI], options EN, options SI (null = same as EN), [explanation EN, SI])
   The FIRST option in each list is the correct answer. script.js shuffles A–D on every attempt. */
const QUESTIONS = [];
let _topic = 0, _n = 0;
function T(topic) { _topic = topic; _n = 0; }
function Q(level, q, en, si, ex) {
  _n += 1;
  QUESTIONS.push({ id: `t${_topic}q${_n}`, topic: _topic, level, q, options: { en, si: si || en }, answer: 0, explain: ex });
}

/* ---------- Topic 1: Digital vs Traditional ---------- */
T(1);
Q('easy', ['Which of these is an example of traditional marketing?', 'මේවායින් traditional marketing සඳහා උදාහරණයක් කුමක්ද?'],
  ['A newspaper advertisement','An Instagram advertisement','A paid search advertisement','An email campaign'],
  ['පුවත්පත් දැන්වීමක්','Instagram දැන්වීමක්','Paid search දැන්වීමක්','Email campaign එකක්'],
  ['Newspapers are an older, offline channel.','පුවත්පත් යනු පැරණි, offline ක්‍රමයකි.']);
Q('easy', ['How is communication in traditional marketing mostly described?', 'Traditional marketing වල සන්නිවේදනය බොහෝවිට කෙබඳුද?'],
  ['Mostly one-way','Mostly two-way','Always real-time','Always personalised'],
  ['බොහෝවිට one-way','බොහෝවිට two-way','හැමවිටම real-time','හැමවිටම personalised'],
  ['TV, print and radio mainly send messages in one direction.','TV, print, radio ප්‍රධාන වශයෙන් එක් පැත්තකට පණිවිඩ යවයි.']);
Q('easy', ['Which payment approach is given as an example of a flexible digital budget?', 'නම්‍යශීලී digital budget එකකට උදාහරණයක් ලෙස දී ඇත්තේ කුමක්ද?'],
  ['Pay-per-click','A fixed yearly billboard fee','A printed leaflet order','A fixed radio contract'],
  ['Pay-per-click','වාර්ෂික ස්ථාවර billboard ගාස්තුවක්','මුද්‍රිත පත්‍රිකා order එකක්','ස්ථාවර radio ගිවිසුමක්'],
  ['Pay-per-click lets the business control spending flexibly.','Pay-per-click මගින් වියදම නම්‍යශීලීව පාලනය කළ හැක.']);
Q('medium', ['Which data can digital marketing provide in real time?', 'Digital marketing මගින් real-time ලබාගත හැකි data මොනවාද?'],
  ['Clicks, visits, engagement and sales','Only the number of leaflets printed','Only newspaper circulation','Only the length of a radio advert'],
  ['Clicks, visits, engagement සහ sales','මුද්‍රණය කළ පත්‍රිකා ගණන පමණි','පුවත්පත් සංසරණය පමණි','Radio ad එකේ දිග පමණි'],
  ['Digital measurement is real-time: clicks, visits, engagement and sales.','Digital වල clicks, visits, engagement, sales real-time මැනිය හැක.']);
Q('medium', ['A shop shows different offers to customers based on their data. Which feature of digital marketing is this?', 'Shop එකක් customer data අනුව වෙනස් offers පෙන්වයි. මෙය digital marketing වල කුමන ලක්ෂණයද?'],
  ['Personalisation','One-way communication','Fixed media cost','Offline reach'], null,
  ['Personalisation means tailoring messages using customer data.','Personalisation යනු customer data අනුව පණිවිඩ ගැළපීමයි.']);
Q('medium', ['A campaign is performing poorly and the team changes the budget the same day. Which advantage does this show?', 'Campaign එක හොඳින් ක්‍රියා නොකරන නිසා කණ්ඩායම එදිනම budget වෙනස් කරයි. මෙය කුමන වාසියද?'],
  ['Flexibility','Mass one-way reach','Printed permanence','Slow feedback'],
  ['Flexibility (නම්‍යශීලී බව)','පොදු one-way reach','මුද්‍රිත ස්ථිර බව','මන්දගාමී feedback'],
  ['Digital advertisements and budgets can be changed based on results.','ප්‍රතිඵල අනුව digital ads සහ budget වෙනස් කළ හැක.']);
Q('medium', ['Customers ask questions under a brand’s post and receive replies. Which advantage is this?', 'Customers brand post එකක් යට ප්‍රශ්න අහලා පිළිතුරු ලබයි. මෙය කුමන වාසියද?'],
  ['Interactive','Fixed cost','Geographically limited','One-way'], null,
  ['Comments, questions and feedback make digital marketing interactive.','Comments, ප්‍රශ්න, feedback නිසා digital marketing interactive වේ.']);
Q('medium', ['Which statement best defines digital marketing?', 'Digital marketing හොඳින්ම අර්ථ දක්වන්නේ කුමන ප්‍රකාශයද?'],
  ['Planning, carrying out and evaluating marketing using digital technologies and data','Promoting products only through printed media','Selling products only inside a physical shop','Designing a logo without measuring any results'],
  ['Digital technology සහ data යොදා marketing plan කිරීම, ක්‍රියාත්මක කිරීම සහ ඇගයීම','මුද්‍රිත මාධ්‍ය හරහා පමණක් ප්‍රවර්ධනය කිරීම','භෞතික කඩය ඇතුළත පමණක් විකිණීම','ප්‍රතිඵල නොමැන logo එකක් නිර්මාණය කිරීම'],
  ['It covers planning, doing and evaluating, with the aim of building relationships and reaching goals.','එයට plan කිරීම, ක්‍රියාත්මක කිරීම, ඇගයීම ඇතුළත් වේ.']);
Q('hard', ['A Negombo restaurant wants to reach only nearby people who like seafood and then track their response. Which option is most suitable?', 'Negombo restaurant එකකට seafood කැමති අසල පිරිසට පමණක් ගොස් ප්‍රතිචාර මැනීමට අවශ්‍යයි. වඩාත් සුදුසු කුමක්ද?'],
  ['A targeted social media advertisement','A national television advertisement','A national newspaper advertisement','A general radio advertisement'],
  ['Target කළ social media දැන්වීමක්','ජාතික රූපවාහිනී දැන්වීමක්','ජාතික පුවත්පත් දැන්වීමක්','පොදු radio දැන්වීමක්'],
  ['Digital ads can target by interest and location, and results are measurable.','Digital ads interest සහ location අනුව target කළ හැකි අතර ප්‍රතිඵල මැනිය හැක.']);
Q('hard', ['Which pairing is correct?', 'නිවැරදි යුගලය කුමක්ද?'],
  ['Traditional: slower feedback; Digital: real-time data','Traditional: two-way comments; Digital: one-way only','Traditional: pay-per-click; Digital: fixed print cost','Traditional: tailored by data; Digital: always general'],
  ['Traditional: මන්දගාමී feedback; Digital: real-time data','Traditional: two-way comments; Digital: one-way පමණි','Traditional: pay-per-click; Digital: ස්ථාවර print වියදම','Traditional: data අනුව ගැළපීම; Digital: හැමවිටම පොදු'],
  ['Traditional feedback can be slow; digital gives real-time data.','Traditional feedback මන්දගාමී විය හැක; digital real-time data දෙයි.']);

/* ---------- Topic 2: SOSTAC ---------- */
T(2);
Q('easy', ['How many stages does the SOSTAC framework have?', 'SOSTAC framework එකේ අදියර කීයක් තිබේද?'],
  ['Six','Four','Five','Seven'], ['හයයි','හතරයි','පහයි','හතයි'],
  ['Situation, Objectives, Strategy, Tactics, Action and Control.','Situation, Objectives, Strategy, Tactics, Action, Control.']);
Q('easy', ['Which question does the “Situation” stage answer?', '“Situation” අදියර පිළිතුරු දෙන ප්‍රශ්නය කුමක්ද?'],
  ['Where are we now?','Where do we want to go?','Who does what and when?','How do we measure success?'],
  ['අපි දැන් ඉන්නේ කොහෙද?','අපිට යන්න ඕන කොහෙටද?','කවුද මොකක්ද කවදාද කරන්නේ?','සාර්ථකත්වය මනින්නේ කොහොමද?'],
  ['Situation studies the current position.','Situation මගින් වර්තමාන තත්ත්වය අධ්‍යයනය කරයි.']);
Q('easy', ['What is the correct order of SOSTAC?', 'SOSTAC වල නිවැරදි අනුපිළිවෙළ කුමක්ද?'],
  ['Situation, Objectives, Strategy, Tactics, Action, Control','Strategy, Objectives, Situation, Tactics, Control, Action','Situation, Strategy, Objectives, Action, Tactics, Control','Objectives, Situation, Tactics, Strategy, Action, Control'], null,
  ['The letters S-O-S-T-A-C give the order.','S-O-S-T-A-C අකුරු අනුපිළිවෙළ පෙන්වයි.']);
Q('medium', ['Setting clear SMART goals belongs to which stage?', 'පැහැදිලි SMART goals සැකසීම අයත් වන්නේ කුමන අදියරටද?'],
  ['Objectives','Situation','Tactics','Control'], null,
  ['Objectives answers “Where do we want to go?”.','Objectives යනු “කොහෙට යන්නද?” යන්නයි.']);
Q('medium', ['Choosing the target audience and value proposition is part of which stage?', 'Target audience සහ value proposition තේරීම කුමන අදියරේ කොටසක්ද?'],
  ['Strategy','Action','Control','Situation'], null,
  ['Strategy decides how to get there: audience, value proposition and approach.','Strategy මගින් audience, value proposition සහ ප්‍රවේශය තීරණය කරයි.']);
Q('medium', ['A team decides to use SEO, email and short videos. Which stage is this?', 'කණ්ඩායමක් SEO, email සහ කෙටි videos පාවිච්චි කිරීමට තීරණය කරයි. මෙය කුමන අදියරද?'],
  ['Tactics','Objectives','Control','Situation'], null,
  ['Tactics are the specific channels and content.','Tactics යනු නිශ්චිත channels සහ content.']);
Q('medium', ['A manager assigns staff, budget and a timeline. Which stage is this?', 'Manager කෙනෙක් staff, budget සහ timeline වෙන් කරයි. මෙය කුමන අදියරද?'],
  ['Action','Strategy','Tactics','Objectives'], null,
  ['Action covers who does what and when.','Action යනු කවුද, මොකක්ද, කවදාද යන්නයි.']);
Q('medium', ['Checking KPIs and improving the campaign belongs to which stage?', 'KPIs පරීක්ෂා කර campaign වැඩිදියුණු කිරීම කුමන අදියරටද?'],
  ['Control','Action','Situation','Strategy'], null,
  ['Control measures success and feeds improvements.','Control මගින් සාර්ථකත්වය මැන වැඩිදියුණු කරයි.']);
Q('hard', ['An online cake shop notes that “few people know the shop”. Where should this go in its SOSTAC plan?', 'Online cake shop එකක් “කඩය ගැන දන්නේ ටික දෙනයි” කියා සටහන් කරයි. SOSTAC plan එකේ මෙය යා යුත්තේ කොතැනටද?'],
  ['Situation','Objectives','Tactics','Action'], null,
  ['It describes where the business is now.','මෙය business එක දැනට සිටින තත්ත්වය විස්තර කරයි.']);
Q('hard', ['A shop has decided to “target local customers who buy cakes for events” but has not chosen any channel. What should it decide next?', 'Shop එකක් “උත්සවවලට cake ගන්න local customers target කිරීම” තීරණය කර ඇත; channel තෝරා නැත. ඊළඟට තීරණය කළ යුත්තේ කුමක්ද?'],
  ['Tactics, such as Instagram videos and WhatsApp ordering','Control, such as checking the cost per order','Situation, because the plan has no channels yet','Action, such as giving staff weekly posting tasks'],
  ['Instagram videos, WhatsApp ordering වැනි Tactics','Cost per order බැලීම වැනි Control','Channels නැති නිසා නැවත Situation','Staff ට සතිපතා posting වැඩ දීම වැනි Action'],
  ['After Strategy comes Tactics: the tools and channels.','Strategy ට පසු Tactics, එනම් tools සහ channels.']);

/* ---------- Topic 3: SMART ---------- */
T(3);
Q('easy', ['What does the “S” in SMART stand for?', 'SMART හි “S” යනු කුමක්ද?'], ['Specific','Social','Simple','Strategic'], null,
  ['Specific: clearly say what you want to achieve.','Specific: ලබාගන්න ඕන දේ පැහැදිලිව කීම.']);
Q('easy', ['What does the “M” in SMART stand for?', 'SMART හි “M” යනු කුමක්ද?'], ['Measurable','Marketable','Manageable','Modern'], null,
  ['Use a number or measure to check progress.','ප්‍රගතිය බලන්න ඉලක්කමක් හෝ මිනුමක් යොදන්න.']);
Q('easy', ['What does “Time-bound” require?', '“Time-bound” සඳහා අවශ්‍ය කුමක්ද?'],
  ['A deadline','A large budget','A new logo','A competitor list'],
  ['Deadline එකක්','විශාල budget එකක්','අලුත් logo එකක්','Competitor ලැයිස්තුවක්'],
  ['Time-bound means setting a deadline.','Time-bound යනු අවසන් දිනයක් තැබීමයි.']);
Q('medium', ['What does “Achievable” mean?', '“Achievable” යන්නෙහි තේරුම කුමක්ද?'],
  ['The goal is realistic','The goal has no number','The goal never ends','The goal copies a competitor'],
  ['ඉලක්කය යථාර්ථවාදීයි','ඉලක්කයට ඉලක්කමක් නැත','ඉලක්කය කිසිදා අවසන් නොවේ','ඉලක්කය competitor ගේ copy එකකි'],
  ['Achievable goals are realistic.','Achievable ඉලක්ක ළඟා කරගත හැකි ඒවායි.']);
Q('medium', ['What does “Relevant” mean in SMART?', 'SMART හි “Relevant” යනු කුමක්ද?'],
  ['The goal supports the business goal','The goal is trending online','The goal is very cheap','The goal uses every channel'],
  ['ඉලක්කය business goal එකට උදව් වේ','ඉලක්කය online trend වේ','ඉලක්කය ඉතා ලාභයි','ඉලක්කය සියලු channels යොදයි'],
  ['A relevant objective supports what the business wants.','Relevant objective එකක් business එකේ අරමුණට උදව් වේ.']);
Q('medium', ['Which objective is the best SMART objective?', 'හොඳම SMART objective එක කුමක්ද?'],
  ['Increase online orders by 20% within three months through social media ads','Get many more customers for the business as soon as we possibly can','Become the best and most popular brand in the whole market','Increase our followers a lot by posting more often on social media'],
  ['Social media ads හරහා මාස තුනක් ඇතුළත online orders 20% කින් වැඩි කිරීම','හැකි ඉක්මනින් business එකට තවත් customers ලා ගොඩක් ලබාගැනීම','මුළු market එකේම හොඳම සහ ජනප්‍රියම brand එක බවට පත්වීම','Social media වල නිතර post කර followers ගොඩක් වැඩි කිරීම'],
  ['It states a result, a number, a deadline and a method.','එහි ප්‍රතිඵලයක්, ඉලක්කමක්, deadline එකක් සහ ක්‍රමයක් ඇත.']);
Q('medium', ['“Get 2,000 website visits.” Which SMART element is clearly missing?', '“Website visits 2,000ක් ලබාගන්න.” පැහැදිලිවම අඩු SMART අංගය කුමක්ද?'],
  ['Time-bound','Measurable','Specific','The number'],
  ['Time-bound','Measurable','Specific','ඉලක්කම'],
  ['There is no deadline.','Deadline එකක් නැත.']);
Q('medium', ['Why is “Get more customers” a weak objective?', '“වැඩිපුර customers ලා ගන්න” දුර්වල objective එකක් වන්නේ ඇයි?'],
  ['It has no clear number or deadline','It mentions customers','It is too short to print','It is about growth'],
  ['පැහැදිලි ඉලක්කමක් හෝ deadline එකක් නැත','එය customers ගැන කියයි','එය මුද්‍රණයට කෙටි වැඩියි','එය වර්ධනය ගැනයි'],
  ['Without a number and deadline, progress cannot be checked.','ඉලක්කමක් සහ deadline නැතිව ප්‍රගතිය බැලිය නොහැක.']);
Q('hard', ['A new shop with 10 orders a month sets a goal of 1,000,000 orders next week. Which element does it mainly fail?', 'මසකට orders 10ක් ලබන අලුත් shop එකක් ලබන සතියේ orders 1,000,000ක ඉලක්කයක් තබයි. ප්‍රධාන වශයෙන් අසමත් වන අංගය කුමක්ද?'],
  ['Achievable','Measurable','Time-bound','Specific'], null,
  ['It has a number and a deadline but is not realistic.','ඉලක්කම සහ deadline තිබුණත් එය යථාර්ථවාදී නොවේ.']);
Q('hard', ['A shop wants more online sales but sets “Gain 500 new likes on the owner’s holiday photos in one month”. Which element is weakest?', 'Online sales වැඩි කිරීමට අවශ්‍ය shop එකක් “මසකින් අයිතිකරුගේ නිවාඩු photos වලට likes 500ක්” යන ඉලක්කය තබයි. දුර්වලම අංගය කුමක්ද?'],
  ['Relevant','Measurable','Time-bound','Specific'], null,
  ['Likes on holiday photos do not support the sales goal.','නිවාඩු photos වල likes sales goal එකට උදව් නොවේ.']);

/* ---------- Topic 4: Owned, Earned, Paid ---------- */
T(4);
Q('easy', ['Which is an example of owned media?', 'Owned media සඳහා උදාහරණයක් කුමක්ද?'],
  ['A company website','A customer review','A paid search ad','Press coverage'], null,
  ['The business controls its own website.','Business එක තමන්ගේ website පාලනය කරයි.']);
Q('easy', ['A customer writes a positive review without being paid. What type of media is this?', 'Customer කෙනෙක් මුදල් නොලබා හොඳ review එකක් ලියයි. මෙය කුමන media වර්ගයද?'],
  ['Earned media','Owned media','Paid media','Traditional media'], null,
  ['Exposure gained from other people is earned.','අනිත් අයගෙන් ලැබෙන ප්‍රචාරය earned media වේ.']);
Q('easy', ['Which is an example of paid media?', 'Paid media සඳහා උදාහරණයක් කුමක්ද?'],
  ['A display banner advertisement','The company email list','Word-of-mouth','The company blog'],
  ['Display banner දැන්වීමක්','Company email list එක','Word-of-mouth','Company blog එක'],
  ['The business pays for display banners.','Display banners සඳහා business එක මුදල් ගෙවයි.']);
Q('medium', ['Which list contains only owned media?', 'Owned media පමණක් ඇති ලැයිස්තුව කුමක්ද?'],
  ['Blog, mobile app, email list','Shares, reviews, word-of-mouth','Facebook ads, search ads, banners','Website, press coverage, search ads'], null,
  ['Blog, app and email list are controlled by the business.','Blog, app, email list business එක පාලනය කරයි.']);
Q('medium', ['A newspaper writes a story about a company without being paid. What is this?', 'පුවත්පතක් මුදල් නොලබා company එකක් ගැන ලිපියක් ලියයි. මෙය කුමක්ද?'],
  ['Earned media','Paid media','Owned media','A/B testing'], null,
  ['Press coverage is earned media, even in a newspaper.','Press coverage යනු earned media වේ.']);
Q('medium', ['A bakery pays to promote its Instagram post. What is the promotion?', 'Bakery එකක් Instagram post එක promote කිරීමට මුදල් ගෙවයි. මෙම ප්‍රවර්ධනය කුමක්ද?'],
  ['Paid media','Earned media','Owned media only','Secondary research'],
  ['Paid media','Earned media','Owned media පමණි','Secondary research'],
  ['Paying for promotion makes it paid media.','ප්‍රවර්ධනයට ගෙවන නිසා paid media වේ.']);
Q('medium', ['Why should a business combine owned, earned and paid media?', 'Business එකක් owned, earned, paid media තුනම යොදිය යුත්තේ ඇයි?'],
  ['To reach people in different ways, build trust and keep a consistent message','To avoid ever measuring the performance of any campaign it runs','To make sure customers only ever see one single advertisement','To replace all customer service with advertising messages'],
  ['විවිධ ක්‍රමවලින් මිනිසුන් වෙත යාමට, විශ්වාසය ගොඩනැගීමට සහ එකම පණිවිඩයක් තබාගැනීමට','කිසිම campaign එකක ප්‍රතිඵල කවදාවත් නොමැනීමට','Customers ට එකම දැන්වීමක් පමණක් පෙනෙන බව තහවුරු කිරීමට','Customer service සියල්ල advertising වලින් ආදේශ කිරීමට'],
  ['Together they widen reach, build trust and keep consistency.','එකට යොදන විට reach, විශ්වාසය සහ consistency ලැබේ.']);
Q('medium', ['Who mainly controls earned media?', 'Earned media ප්‍රධාන වශයෙන් පාලනය කරන්නේ කවුද?'],
  ['Other people, such as customers and journalists','The business owner, who writes every word','The advertising platform that sells the space','The website developer of the company'],
  ['Customers, මාධ්‍යවේදීන් වැනි අනිත් අය','හැම වචනයක්ම ලියන business අයිතිකරු','Ad space විකුණන platform එක','Company එකේ website developer'],
  ['Earned exposure comes from what others choose to say.','Earned යනු අනිත් අය තමන්ගේ කැමැත්තෙන් කියන දේයි.']);
Q('hard', ['A café posts on its own page, a fan shares it, and the café then boosts it. What is the correct sequence?', 'Café එකක් තමන්ගේ page එකේ post කරයි, fan කෙනෙක් share කරයි, පසුව café එක boost කරයි. නිවැරදි අනුපිළිවෙළ කුමක්ද?'],
  ['Owned → Earned → Paid','Paid → Owned → Earned','Earned → Paid → Owned','Owned → Paid → Earned'], null,
  ['Own page = owned, fan share = earned, boost = paid.','තමන්ගේ page = owned, share = earned, boost = paid.']);
Q('hard', ['A business has no advertising budget this month but wants more exposure from other people. What should it encourage?', 'මෙම මාසයේ advertising budget නැති business එකකට අනිත් අයගෙන් වැඩි ප්‍රචාරයක් අවශ්‍යයි. දිරිමත් කළ යුත්තේ කුමක්ද?'],
  ['Customer reviews and shares','Paid search ads','Display banners','Instagram ads'], null,
  ['Reviews and shares are earned media and are not bought as ads.','Reviews සහ shares earned media වන අතර ad ලෙස මිලට ගන්නේ නැත.']);

/* ---------- Topic 5: Customer Journey ---------- */
T(5);
Q('easy', ['What is the correct order of the customer journey stages?', 'Customer journey අදියරවල නිවැරදි අනුපිළිවෙළ කුමක්ද?'],
  ['Plan → Reach → Act → Convert → Engage','Reach → Plan → Convert → Act → Engage','Plan → Act → Reach → Engage → Convert','Engage → Convert → Act → Reach → Plan'], null,
  ['The notes give Plan, Reach, Act, Convert, Engage.','Plan, Reach, Act, Convert, Engage.']);
Q('easy', ['In which stage does the customer complete the purchase?', 'Customer මිලදී ගැනීම සම්පූර්ණ කරන්නේ කුමන අදියරේදීද?'], ['Convert','Reach','Plan','Act'], null,
  ['Convert is the completed action or purchase.','Convert යනු සම්පූර්ණ කළ purchase එකයි.']);
Q('easy', ['Which stage makes people aware and attracts visitors?', 'මිනිසුන් දැනුවත් කර visitors ආකර්ෂණය කරන අදියර කුමක්ද?'], ['Reach','Engage','Convert','Plan'], null,
  ['Reach is about awareness and attracting visitors.','Reach යනු awareness සහ visitors ලබාගැනීමයි.']);
Q('medium', ['A customer visits a website and compares phone features. Which stage is this?', 'Customer website එකට ගොස් phone features සංසන්දනය කරයි. මෙය කුමන අදියරද?'], ['Act','Convert','Reach','Engage'], null,
  ['Act is interest and interaction before buying.','Act යනු මිලදී ගැනීමට පෙර උනන්දුව සහ interaction.']);
Q('medium', ['A phone shop sends support information after a sale. Which stage is this?', 'Phone shop එකක් විකිණීමෙන් පසු support තොරතුරු යවයි. මෙය කුමන අදියරද?'], ['Engage','Plan','Reach','Convert'], null,
  ['Engage keeps the customer and encourages repeat business.','Engage මගින් customer රඳවා නැවත මිලදී ගැනීම් දිරිගන්වයි.']);
Q('medium', ['What happens in the Plan stage?', 'Plan අදියරේදී සිදුවන්නේ කුමක්ද?'],
  ['The business sets goals and understands its audience','The customer pays for the product online','The shop sends a follow-up offer to buyers','The customer first clicks the buy button'],
  ['Business එක goals සකසා audience තේරුම් ගනී','Customer online මුදල් ගෙවයි','Shop එක follow-up offer යවයි','Customer මුලින්ම buy button click කරයි'],
  ['Planning comes first: goals and audience.','මුලින්ම goals සහ audience.']);
Q('medium', ['Why is the customer journey called a repeating cycle?', 'Customer journey නැවත සිදුවන චක්‍රයක් ලෙස හඳුන්වන්නේ ඇයි?'],
  ['Customer feedback can help the business plan better next time','Customers must always buy the same product every single week','Advertisements can never be changed once they are published','The Reach stage is repeated forever and others happen only once'],
  ['Customer feedback ඊළඟ වර වඩා හොඳින් plan කිරීමට උදව් වේ','Customers සෑම සතියකම එකම භාණ්ඩය මිලදී ගත යුතුයි','Publish කළ පසු ads වෙනස් කළ නොහැක','Reach පමණක් සදාකාලිකව නැවත සිදුවේ'],
  ['Feedback from Engage feeds back into Plan.','Engage වල feedback නැවත Plan වෙත යයි.']);
Q('medium', ['A young person sees a video advertisement for a phone for the first time. Which stage is this?', 'තරුණයෙක් phone එකක video ad එකක් මුලින්ම දකී. මෙය කුමන අදියරද?'], ['Reach','Convert','Engage','Act'], null,
  ['First awareness belongs to Reach.','මුල් දැනුවත්වීම Reach වේ.']);
Q('hard', ['Many people visit a shop’s website and compare products but very few order. Which move in the journey is weak?', 'බොහෝ දෙනා website එකට ඇවිත් products සංසන්දනය කරයි, නමුත් order කරන්නේ ටික දෙනයි. Journey එකේ දුර්වල මාරුව කුමක්ද?'],
  ['Act to Convert','Plan to Reach','Reach to Act','Convert to Engage'], null,
  ['They are interacting (Act) but not buying (Convert).','Interaction (Act) ඇත, මිලදී ගැනීම (Convert) නැත.']);
Q('hard', ['Customers buy once but never return. Which action best targets the problem?', 'Customers එක වරක් මිලදී ගෙන නැවත නොඑති. මේ ප්‍රශ්නයට හොඳම ක්‍රියාව කුමක්ද?'],
  ['Send helpful support information and follow-up offers','Show awareness videos to people who do not know the shop','Identify the age group of new customers before any sale','Add more product features to the comparison page'],
  ['ප්‍රයෝජනවත් support තොරතුරු සහ follow-up offers යැවීම','Shop එක නොදන්නා අයට awareness videos පෙන්වීම','විකිණීමට පෙර අලුත් customers ගේ වයස් කාණ්ඩය හඳුනාගැනීම','Comparison page එකට තවත් features එක් කිරීම'],
  ['This is the Engage stage, which encourages repeat business.','මෙය නැවත මිලදී ගැනීම් දිරිගන්වන Engage අදියරයි.']);

/* ---------- Topic 6: Campaign Research ---------- */
T(6);
Q('easy', ['Which is an example of primary research?', 'Primary research සඳහා උදාහරණයක් කුමක්ද?'],
  ['Your own customer survey','An industry report','A published market report','Google Trends data'],
  ['ඔයාගේම customer survey එක','Industry report එකක්','ප්‍රකාශිත market report එකක්','Google Trends data'],
  ['You collect it yourself for your own purpose.','ඔයාම ඔයාගේ අරමුණට එකතු කරන තොරතුරු.']);
Q('easy', ['Secondary research uses information that…', 'Secondary research යොදන තොරතුරු…'],
  ['already exists and was collected by someone else','you collect through your own new interviews','comes only from your own A/B tests','has not been collected by anyone yet'],
  ['දැනටමත් ඇති, වෙනත් කෙනෙක් එකතු කළ ඒවායි','ඔයාගේම අලුත් interviews වලින් ලැබෙන ඒවායි','ඔයාගේ A/B tests වලින් පමණක් ලැබෙන ඒවායි','තවම කිසිවෙක් එකතු නොකළ ඒවායි'],
  ['Secondary data is existing information.','Secondary යනු තිබෙන තොරතුරුයි.']);
Q('easy', ['Age, gender, income and education are which type of audience information?', 'වයස, ස්ත්‍රී/පුරුෂ භාවය, ආදායම, අධ්‍යාපනය කුමන වර්ගයේ audience තොරතුරුද?'],
  ['Demographic','Geographic','Psychographic','Behavioural'], null,
  ['These are demographic facts.','මේවා demographic තොරතුරු වේ.']);
Q('medium', ['Values, interests and lifestyle are part of which audience research?', 'වටිනාකම්, රුචිකත්ව, ජීවන රටාව කුමන audience research කොටසක්ද?'],
  ['Psychographic','Demographic','Geographic','Behavioural'], null,
  ['Psychographic research looks at values, interests and lifestyle.','Psychographic යනු values, interests, lifestyle.']);
Q('medium', ['A business studies buying habits and purchase history. Which type is this?', 'Business එකක් buying habits සහ purchase history අධ්‍යයනය කරයි. මෙය කුමන වර්ගයද?'],
  ['Behavioural','Demographic','Psychographic','Geographic'], null,
  ['Behavioural data is about what people do.','Behavioural යනු මිනිසුන් කරන දේ ගැනයි.']);
Q('medium', ['Whether customers live in urban or rural areas, and which language they use, is which type?', 'Customers නාගරිකද ග්‍රාමීයද, භාවිතා කරන භාෂාව කුමක්ද යන්න කුමන වර්ගයද?'],
  ['Geographic','Behavioural','Psychographic','Demographic'], null,
  ['The notes list region, location, urban/rural and language as geographic.','Region, location, urban/rural, language geographic වේ.']);
Q('medium', ['Which question does quantitative data mainly answer?', 'Quantitative data ප්‍රධාන වශයෙන් පිළිතුරු දෙන ප්‍රශ්නය කුමක්ද?'],
  ['How many?','Why?','What does it feel like?','Which story?'],
  ['කීයද?','ඇයි?','හැඟීම කෙබඳුද?','කුමන කතාවද?'],
  ['Quantitative = how many; qualitative = why.','Quantitative = කීයද; qualitative = ඇයි.']);
Q('medium', ['Which is a secondary research source?', 'Secondary research මූලාශ්‍රයක් කුමක්ද?'],
  ['An industry and market report','Your own focus group','Your own customer interviews','Your own website poll'],
  ['Industry සහ market report එකක්','ඔයාගේ focus group එක','ඔයාගේ customer interviews','ඔයාගේ website poll එක'],
  ['The report was collected by someone else.','Report එක වෙනත් කෙනෙක් එකතු කළ එකකි.']);
Q('hard', ['Sales data show 60% of visitors leave at checkout. The team now wants to know why. What is the best next step?', 'Data අනුව visitors ලාගෙන් 60% checkout එකේදී ඉවත් වේ. දැන් කණ්ඩායමට “ඇයි” දැනගැනීමට අවශ්‍යයි. හොඳම ඊළඟ පියවර කුමක්ද?'],
  ['Interview customers to get qualitative insight','Count the number of visitors once again','Read an industry report about another country','Increase the advertising budget immediately'],
  ['Qualitative insight ලබාගැනීමට customers interview කිරීම','Visitors ගණන නැවත ගණන් කිරීම','වෙනත් රටක industry report එකක් කියවීම','Advertising budget වහාම වැඩි කිරීම'],
  ['“Why?” is answered by qualitative research such as interviews.','“ඇයි?” යන්නට interviews වැනි qualitative research යොදයි.']);
Q('hard', ['A Sri Lankan business is planning a festival campaign. Which approach follows the notes?', 'ශ්‍රී ලාංකික business එකක් උත්සව campaign එකක් plan කරයි. Notes අනුව නිවැරදි ක්‍රමය කුමක්ද?'],
  ['Consider language and culture, use respectful content and gain consent for data','Use one foreign message for everyone and ignore local festivals','Collect customer phone numbers without telling the customers','Assume urban and rural customers have exactly the same access'],
  ['භාෂාව හා සංස්කෘතිය සලකා, ගෞරවාන්විත content යොදා, data සඳහා consent ගැනීම','හැමෝටම එකම විදේශීය පණිවිඩයක් යොදා දේශීය උත්සව නොසැලකීම','Customers ට නොකියා phone numbers එකතු කිරීම','නාගරික හා ග්‍රාමීය customers ට එකම access ඇතැයි උපකල්පනය'],
  ['Consider language, festivals, culture, access differences and consent.','භාෂාව, උත්සව, සංස්කෘතිය, access වෙනස්කම් සහ consent සලකන්න.']);

/* ---------- Topic 7: Social Listening ---------- */
T(7);
Q('easy', ['What is social listening?', 'Social listening යනු කුමක්ද?'],
  ['Monitoring online conversations to understand what people think','Playing music on a brand’s social media pages for followers','Sending the same advertisement to every email address','Turning off comments on all company social media posts'],
  ['මිනිසුන් හිතන දේ තේරුම් ගැනීමට online කතාබහ නිරීක්ෂණය','Brand page වල followers සඳහා සංගීතය වාදනය','හැම email එකකටම එකම ad එක යැවීම','Company posts වල comments off කිරීම'],
  ['It monitors comments, mentions and trends.','Comments, mentions, trends නිරීක්ෂණය කරයි.']);
Q('easy', ['Grouping comments as positive, neutral or negative is called…', 'Comments positive, neutral, negative ලෙස කාණ්ඩ කිරීම හඳුන්වන්නේ…'],
  ['Sentiment analysis','Keyword monitoring','Competitor benchmarking','A/B testing'], null,
  ['Sentiment analysis classifies feeling.','Sentiment analysis හැඟීම වර්ග කරයි.']);
Q('easy', ['Which of these tools is mentioned in the lecture for social listening?', 'Lecture එකේ social listening සඳහා සඳහන් tool එකක් කුමක්ද?'],
  ['Brandwatch','Microsoft Paint','Calculator','Notepad'], null,
  ['Tools listed: Meta Business Suite, Google Trends, Hootsuite, Sprout Social, Brandwatch.','Meta Business Suite, Google Trends, Hootsuite, Sprout Social, Brandwatch.']);
Q('medium', ['Searching for mentions of a brand name is which technique?', 'Brand නම සඳහන් වන තැන් සෙවීම කුමන ක්‍රමයද?'],
  ['Keyword monitoring','Sentiment analysis','Community observation','Usability testing'], null,
  ['Keyword monitoring tracks brand, product and campaign words.','Keyword monitoring මගින් brand, product, campaign වචන track කරයි.']);
Q('medium', ['A team notices a fast-rising product topic with a popular hashtag. Which technique is this?', 'කණ්ඩායමක් ජනප්‍රිය hashtag එකක් සමඟ වේගයෙන් නැගී එන product මාතෘකාවක් දකී. මෙය කුමන ක්‍රමයද?'],
  ['Hashtag & trend monitoring','Sentiment analysis','Primary interviewing','Conversion tracking'], null,
  ['It follows popular hashtags and rising topics.','ජනප්‍රිය hashtags සහ නැගී එන මාතෘකා අනුගමනය.']);
Q('medium', ['Comparing your reviews with another company’s reviews is…', 'ඔයාගේ reviews වෙනත් company එකක reviews සමඟ සංසන්දනය කිරීම…'],
  ['Competitor benchmarking','Keyword monitoring only','A/B testing','Paid media'],
  ['Competitor benchmarking','Keyword monitoring පමණි','A/B testing','Paid media'],
  ['Benchmarking compares you with competitors.','Benchmarking මගින් competitors සමඟ සංසන්දනය කරයි.']);
Q('medium', ['Which is a benefit of social listening?', 'Social listening හි වාසියක් කුමක්ද?'],
  ['Finding complaints and solving problems early','Guaranteeing that every advertisement succeeds','Removing the need to understand customers','Stopping competitors from posting online'],
  ['පැමිණිලි හඳුනාගෙන ප්‍රශ්න ඉක්මනින් විසඳීම','හැම ad එකක්ම සාර්ථක වන බවට සහතිකය','Customers තේරුම් ගැනීමේ අවශ්‍යතාව නැති කිරීම','Competitors online post කිරීම නැවැත්වීම'],
  ['Early complaint detection is a listed benefit.','පැමිණිලි කලින් හඳුනාගැනීම වාසියකි.']);
Q('medium', ['Social listening can help improve…', 'Social listening මගින් වැඩිදියුණු කළ හැක්කේ…'],
  ['Products, customer service and marketing messages','Only the colour of the office walls','Only the price of printing paper','Nothing, because it only counts followers'],
  ['Products, customer service සහ marketing messages','Office බිත්තිවල පාට පමණි','Print කඩදාසි මිල පමණි','කිසිවක් නැත, followers ගණන් කිරීම පමණි'],
  ['Listening insights improve products, service and messages.','ලැබෙන insights products, service, messages වැඩිදියුණු කරයි.']);
Q('hard', ['Many comments say “delivery was very late”. What is the best response using social listening?', 'බොහෝ comments “delivery එක ඉතා ප්‍රමාදයි” කියයි. Social listening අනුව හොඳම ප්‍රතිචාරය කුමක්ද?'],
  ['Treat it as negative sentiment and fix the delivery problem','Count it as positive sentiment because people are talking','Delete every comment and keep the delivery process as it is','Change the logo and ignore what customers are saying'],
  ['Negative sentiment ලෙස සලකා delivery ප්‍රශ්නය විසඳීම','මිනිසුන් කතා කරන නිසා positive ලෙස ගැනීම','Comments delete කර delivery ක්‍රමය එලෙසම තැබීම','Logo වෙනස් කර customers කියන දේ නොසැලකීම'],
  ['Find complaints and solve problems early.','පැමිණිලි හඳුනාගෙන කලින් විසඳන්න.']);
Q('hard', ['Which set lists the four social listening techniques in the notes?', 'Notes හි social listening ක්‍රම හතර දැක්වෙන කට්ටලය කුමක්ද?'],
  ['Keywords, hashtags/trends, sentiment, competitor/community','Surveys, interviews, polls, focus groups','Owned, earned, paid, traditional media','Reach, act, convert, engage'], null,
  ['These are the four techniques.','මේවා ක්‍රම හතරයි.']);

/* ---------- Topic 8: Calculations ---------- */
T(8);
Q('easy', ['What is the correct formula for CTR?', 'CTR සඳහා නිවැරදි සූත්‍රය කුමක්ද?'],
  ['(Clicks ÷ Impressions) × 100','(Impressions ÷ Clicks) × 100','Ad spend ÷ Clicks','(Orders ÷ Clicks) × 100'], null,
  ['CTR is the percentage of impressions that led to clicks.','CTR යනු click වූ impressions ප්‍රතිශතයයි.']);
Q('easy', ['A campaign has 10,000 impressions and 500 clicks. What is the CTR?', 'Impressions 10,000 සහ clicks 500 නම් CTR කීයද?'],
  ['5%','0.5%','20%','50%'], null,
  ['(500 ÷ 10,000) × 100 = 5%.','(500 ÷ 10,000) × 100 = 5%.']);
Q('easy', ['Ad spend is Rs. 5,000 and clicks are 500. What is the CPC?', 'Ad spend Rs. 5,000 සහ clicks 500 නම් CPC කීයද?'],
  ['Rs. 10','Rs. 0.10','Rs. 100','Rs. 250'], null,
  ['CPC = 5,000 ÷ 500 = Rs. 10.','CPC = 5,000 ÷ 500 = Rs. 10.']);
Q('medium', ['Ad spend is Rs. 12,000 and the campaign produced 60 orders. What is the CPR?', 'Ad spend Rs. 12,000 සහ orders 60 නම් CPR කීයද?'],
  ['Rs. 200','Rs. 20','Rs. 500','Rs. 720'], null,
  ['CPR = 12,000 ÷ 60 = Rs. 200 per order.','CPR = 12,000 ÷ 60 = order එකකට Rs. 200.']);
Q('medium', ['There are 800 clicks and 40 orders. What is the conversion rate?', 'Clicks 800 සහ orders 40 නම් conversion rate කීයද?'],
  ['5%','20%','2%','50%'], null,
  ['(40 ÷ 800) × 100 = 5%.','(40 ÷ 800) × 100 = 5%.']);
Q('medium', ['A post reached 4,000 people and received 320 interactions. What is the engagement rate?', 'Post එකක් 4,000 දෙනෙකුට ගොස් interactions 320ක් ලැබුණි. Engagement rate කීයද?'],
  ['8%','12.5%','0.8%','32%'], null,
  ['(320 ÷ 4,000) × 100 = 8%.','(320 ÷ 4,000) × 100 = 8%.']);
Q('medium', ['Revenue is Rs. 45,000 and ad spend is Rs. 9,000. What is the ROAS?', 'Revenue Rs. 45,000 සහ ad spend Rs. 9,000 නම් ROAS කීයද?'],
  ['5','0.2','36,000','500'], null,
  ['ROAS = 45,000 ÷ 9,000 = 5, so Rs. 5 revenue per Rs. 1.','ROAS = 45,000 ÷ 9,000 = 5; Rs. 1කට Rs. 5.']);
Q('medium', ['Which metric divides interactions by reach?', 'Interactions, reach වලින් බෙදන metric එක කුමක්ද?'],
  ['Engagement Rate','CTR','Conversion Rate','ROAS'], null,
  ['Engagement Rate = (Interactions ÷ Reach) × 100.','Engagement Rate = (Interactions ÷ Reach) × 100.']);
Q('hard', ['Campaign: 20,000 impressions, CTR 3%, ad spend Rs. 9,000. What is the CPC?', 'Impressions 20,000, CTR 3%, ad spend Rs. 9,000. CPC කීයද?'],
  ['Rs. 15','Rs. 30','Rs. 45','Rs. 3'], null,
  ['Clicks = 3% of 20,000 = 600. CPC = 9,000 ÷ 600 = Rs. 15.','Clicks = 20,000 න් 3% = 600. CPC = 9,000 ÷ 600 = Rs. 15.']);
Q('hard', ['A campaign has 1,200 clicks, a 4% conversion rate and ad spend of Rs. 12,000. What is the cost per order?', 'Clicks 1,200, conversion rate 4%, ad spend Rs. 12,000. Order එකක වියදම කීයද?'],
  ['Rs. 250','Rs. 10','Rs. 48','Rs. 300'], null,
  ['Orders = 4% of 1,200 = 48. CPR = 12,000 ÷ 48 = Rs. 250.','Orders = 1,200 න් 4% = 48. CPR = 12,000 ÷ 48 = Rs. 250.']);

/* ---------- Topic 9: A/B Testing ---------- */
T(9);
Q('easy', ['What is A/B testing?', 'A/B testing යනු කුමක්ද?'],
  ['Comparing two versions of one item to see which performs better','Running two unrelated campaigns in two different years','Asking one customer for an opinion about the company','Adding the results of two advertisements together'],
  ['එක item එකක versions දෙකක් සංසන්දනය කර හොඳ එක සෙවීම','වසර දෙකක සම්බන්ධ නැති campaigns දෙකක් කිරීම','එක customer කෙනෙකුගෙන් අදහසක් ඇසීම','Ads දෙකක ප්‍රතිඵල එකතු කිරීම'],
  ['A/B testing compares Version A with Version B.','Version A සහ Version B සංසන්දනය කරයි.']);
Q('easy', ['How many things should you change between Version A and Version B?', 'Version A සහ B අතර වෙනස් කළ යුතු දේවල් ගණන කීයද?'],
  ['One','Two','Three','As many as possible'], ['එකයි','දෙකයි','තුනයි','හැකි තරම් ගොඩක්'],
  ['Changing one thing shows what caused the result.','එක දෙයක් වෙනස් කළ විට හේතුව පැහැදිලිය.']);
Q('easy', ['How should the audience be split?', 'Audience බෙදිය යුත්තේ කෙසේද?'],
  ['Randomly into two groups','By putting friends in Group B','By giving both versions to one person only','By age, with young people seeing only B'],
  ['අහඹු ලෙස කණ්ඩායම් දෙකකට','යාළුවන් Group B ට දමා','දෙකම එක් කෙනෙකුට පමණක් දී','තරුණයින්ට B පමණක් පෙන්වා'],
  ['Random groups make a fair comparison.','Random කණ්ඩායම් සාධාරණ සංසන්දනයක් දෙයි.']);
Q('medium', ['When should the success measure be chosen?', 'Success measure එක තෝරාගත යුත්තේ කවදාද?'],
  ['Before the test','After seeing which version you like','After the campaign budget is finished','It is not needed'],
  ['Test එකට පෙර','ඔයා කැමති version එක දැකීමෙන් පසු','Budget අවසන් වූ පසු','එය අවශ්‍ය නැත'],
  ['Deciding first, e.g. CTR, keeps the judgement fair.','CTR වැනි මිනුම කලින් තීරණය කරයි.']);
Q('medium', ['Why should a test run long enough?', 'Test එක ප්‍රමාණවත් කාලයක් කළ යුත්තේ ඇයි?'],
  ['To collect enough data','To spend the whole yearly budget','To change many things slowly','To make customers see only A'],
  ['ප්‍රමාණවත් data එකතු කිරීමට','වාර්ෂික budget සියල්ල වියදම් කිරීමට','දේවල් ගොඩක් හෙමින් වෙනස් කිරීමට','Customers ට A පමණක් පෙන්වීමට'],
  ['Too little data can mislead.','Data අඩු නම් වැරදි නිගමන විය හැක.']);
Q('medium', ['Which is a benefit of A/B testing?', 'A/B testing හි වාසියක් කුමක්ද?'],
  ['Decisions use evidence instead of guesses','Every new advertisement becomes free','No audience is ever needed','Results never need to be measured'],
  ['අනුමාන වෙනුවට සාක්ෂි මත තීරණ','හැම අලුත් ad එකක්ම නොමිලේ වීම','Audience අවශ්‍ය නොවීම','ප්‍රතිඵල මැනීම අවශ්‍ය නොවීම'],
  ['It supports evidence-based decisions and can cut waste.','සාක්ෂි මත තීරණ ගැනීමට සහ නාස්තිය අඩු කිරීමට උදව් වේ.']);
Q('medium', ['A team changes the image, headline and button at once. What is the problem?', 'කණ්ඩායමක් image, headline, button තුනම එකවර වෙනස් කරයි. ප්‍රශ්නය කුමක්ද?'],
  ['They cannot know which change caused the result','The audience cannot be split into groups','CTR cannot be calculated for either version','The advertisement becomes earned media'],
  ['කුමන වෙනස නිසා ප්‍රතිඵලය ආවාද දැනගත නොහැක','Audience බෙදිය නොහැක','කිසිම version එකක CTR ගණනය කළ නොහැක','Ad එක earned media බවට පත්වේ'],
  ['Change only one thing at a time.','වරකට එක දෙයක් පමණක් වෙනස් කරන්න.']);
Q('medium', ['Which is a suitable single item to test?', 'Test කිරීමට සුදුසු තනි item එකක් කුමක්ද?'],
  ['The button','The whole marketing plan','All channels together','The entire company'],
  ['Button එක','මුළු marketing plan එක','සියලු channels එකට','මුළු company එකම'],
  ['Examples: image, headline or button.','උදා: image, headline, button.']);
Q('hard', ['Version A: 4,000 impressions and 120 clicks. Version B: 5,000 impressions and 175 clicks. Success is CTR. What should the business conclude?', 'Version A: impressions 4,000, clicks 120. Version B: impressions 5,000, clicks 175. මිනුම CTR නම් නිගමනය කුමක්ද?'],
  ['B performs better: 3.5% against 3%','A performs better: 4% against 3.5%','They perform equally at 3%','B is better only because it has more impressions'],
  ['B හොඳයි: 3% ට එරෙහිව 3.5%','A හොඳයි: 3.5% ට එරෙහිව 4%','දෙකම 3% සමානයි','Impressions වැඩි නිසා පමණක් B හොඳයි'],
  ['A = 120 ÷ 4,000 = 3%. B = 175 ÷ 5,000 = 3.5%.','A = 120 ÷ 4,000 = 3%. B = 175 ÷ 5,000 = 3.5%.']);
Q('hard', ['After B wins a headline test, what should the team do next?', 'Headline test එකෙන් B ජයගත් පසු කණ්ඩායම කළ යුත්තේ කුමක්ද?'],
  ['Keep the better version and test the next idea','Stop measuring campaign results forever','Change everything about B at once','Return to A without any reason'],
  ['හොඳ version එක තබාගෙන ඊළඟ අදහස test කිරීම','Campaign ප්‍රතිඵල මැනීම සදහටම නැවැත්වීම','B හි සියල්ල එකවර වෙනස් කිරීම','හේතුවක් නැතිව A වෙත යාම'],
  ['Testing is continuous improvement.','Testing අඛණ්ඩ වැඩිදියුණු කිරීමකි.']);

/* ---------- Topic 10: Mixed revision ---------- */
T(10);
Q('easy', ['According to the quick revision, what does “Owned / Earned / Paid” mean?', 'Quick revision අනුව “Owned / Earned / Paid” යනු කුමක්ද?'],
  ['Control it / others talk about you / pay to promote','Buy it / sell it / return it','Plan it / test it / delete it','Pay for it / own it / ignore it'],
  ['ඔයා පාලනය කිරීම / අනිත් අය කතා කිරීම / ගෙවා ප්‍රවර්ධනය','මිලට ගැනීම / විකිණීම / ආපසු දීම','Plan / test / delete','ගෙවීම / හිමිකම / නොසැලකීම'],
  ['This is the short memory line.','මෙය කෙටි මතක පේළියයි.']);
Q('easy', ['What is the first step when answering a scenario question?', 'Scenario question එකකට පිළිතුරු ලිවීමේ පළමු පියවර කුමක්ද?'],
  ['Identify the business problem','Add a result or benefit','Give an example','Calculate the ROAS'],
  ['Business ප්‍රශ්නය හඳුනාගැනීම','ප්‍රතිඵලයක් හෝ වාසියක් එක් කිරීම','උදාහරණයක් දීම','ROAS ගණනය කිරීම'],
  ['First understand the problem, then pick the concept.','මුලින් ප්‍රශ්නය තේරුම්ගෙන concept තෝරන්න.']);
Q('medium', ['After explaining the concept in simple words, what should you do next in a scenario answer?', 'Scenario පිළිතුරක concept සරලව පැහැදිලි කළ පසු ඊළඟට කළ යුත්තේ කුමක්ද?'],
  ['Apply it to the business with an example','Identify the business problem','Choose a different framework','End the answer immediately'],
  ['උදාහරණයක් සමඟ business එකට යෙදීම','Business ප්‍රශ්නය හඳුනාගැනීම','වෙනත් framework එකක් තේරීම','පිළිතුර වහාම අවසන් කිරීම'],
  ['Identify, choose, explain, apply, then add a benefit.','හඳුනාගැනීම, තේරීම, පැහැදිලි කිරීම, යෙදීම, වාසිය.']);
Q('medium', ['A business needs one framework to plan a whole campaign, from current position to measuring success. Which should it use?', 'වර්තමාන තත්ත්වයේ සිට සාර්ථකත්වය මැනීම දක්වා මුළු campaign එක plan කිරීමට යොදිය යුතු framework එක කුමක්ද?'],
  ['SOSTAC','SMART','ROAS','CTR'], null,
  ['SOSTAC covers Situation through Control.','SOSTAC හි Situation සිට Control දක්වා ඇත.']);
Q('medium', ['Which pair matches the concept correctly?', 'නිවැරදිව ගැළපෙන යුගලය කුමක්ද?'],
  ['Primary research: collect information yourself','Earned media: advertisements you buy','Convert: first awareness of a brand','CTR: revenue divided by ad spend'],
  ['Primary research: තොරතුරු ඔයාම එකතු කිරීම','Earned media: ඔයා මිලට ගන්නා ads','Convert: brand එක මුලින්ම දැනගැනීම','CTR: revenue ÷ ad spend'],
  ['The other three pairs are mixed up.','අනිත් යුගල තුන පටලැවී ඇත.']);
Q('medium', ['Impressions = 25,000 and clicks = 750. What is the CTR?', 'Impressions = 25,000, clicks = 750. CTR කීයද?'],
  ['3%','0.3%','7.5%','33%'], null,
  ['(750 ÷ 25,000) × 100 = 3%.','(750 ÷ 25,000) × 100 = 3%.']);
Q('medium', ['Ad spend = Rs. 8,000 and revenue = Rs. 24,000. What is the ROAS?', 'Ad spend = Rs. 8,000, revenue = Rs. 24,000. ROAS කීයද?'],
  ['3','0.33','16,000','300'], null,
  ['24,000 ÷ 8,000 = 3.','24,000 ÷ 8,000 = 3.']);
Q('hard', ['A company wants to find out what people think about its new drink without asking them directly. Which approach fits best?', 'Company එකකට කෙලින්ම නොඅසා තම අලුත් බීම ගැන මිනිසුන් හිතන දේ දැනගැනීමට අවශ්‍යයි. හොඳම ක්‍රමය කුමක්ද?'],
  ['Social listening','A focus group','A customer survey','A customer interview'], null,
  ['Social listening monitors existing online conversations.','Social listening පවතින online කතාබහ නිරීක්ෂණය කරයි.']);
Q('hard', ['An ad gets a high CTR but very few orders. Which metric will best show this weakness?', 'Ad එකකට ඉහළ CTR ඇත, නමුත් orders ඉතා අඩුයි. මේ දුර්වලතාව හොඳින්ම පෙන්වන metric එක කුමක්ද?'],
  ['Conversion Rate','Impressions','CTR','Reach'], null,
  ['Conversion Rate shows how many clicks became orders.','Clicks වලින් කීයක් orders වූවාද යන්න Conversion Rate පෙන්වයි.']);
Q('hard', ['A shop wants to know whether a red or blue button gets more orders. Which combination is best?', 'රතු හෝ නිල් button එකෙන් වැඩි orders ලැබෙනවාද දැනගැනීමට හොඳම සංයෝජනය කුමක්ද?'],
  ['A/B test the colour only, with conversion rate as the measure','Change the colour and headline together, then guess the winner','Use an industry report and never show either button to users','Count reach for one colour only and ignore the other one'],
  ['පාට පමණක් A/B test කර conversion rate මැනීම','පාටයි headline එකයි එකට වෙනස් කර ජයග්‍රාහකයා අනුමාන කිරීම','Industry report එකක් යොදා button users ට නොපෙන්වීම','එක පාටක reach පමණක් ගණන් කර අනෙක නොසැලකීම'],
  ['Change one thing and choose the measure before testing.','එක දෙයක් වෙනස් කර, මිනුම කලින් තෝරන්න.']);
