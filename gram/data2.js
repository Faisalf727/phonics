ST.push(
{id:'art',t:'a / an / the',ic:'🍎',sum:'أدوات التعريف والتنكير',
sc:[
{k:'intro',t:'a وan تعنيان "واحد"',s:'نضعهما قبل اسم مفرد',img:'boy',say:'I have *a* ball and *an* apple.',cap:'نستعمل a أو an قبل اسم واحد يُعد، حين لا نحدد شيئًا بعينه. والاختيار بينهما يعتمد على أول صوت في الكلمة التالية.'},
{k:'cmp',t:'a أم an؟',s:'انظر إلى الصوت الأول',a:{h:'a',ar:'قبل صوت ساكن (غير a e i o u)',ex:[['*a* book','كتاب'],['*a* dog','كلب'],['*a* pen','قلم']]},b:{h:'an',ar:'قبل صوت a e i o u',ex:[['*an* apple','تفاحة'],['*an* egg','بيضة'],['*an* umbrella','مظلة']]},note:'نقول an hour لأن h لا تُنطق، ونقول a university لأنها تبدأ بصوت y.',cap:'إن بدأت الكلمة بصوت علة a e i o u فنستعمل an، وإلا فنستعمل a. والعبرة بالنطق لا بالكتابة.'},
{k:'rule',t:'متى نقول the؟',s:'حين يعرف السامع ما نقصد',big:['the = ذلك المحدد'],ex:[['I have a pen. *The* pen is blue.','ذكرته أولًا ثم صار معروفًا'],['*The* sun is hot.','شمس واحدة فقط'],['Open *the* door.','الباب المعروف لنا']],note:'the تصلح للمفرد والجمع.',cap:'أول مرة نذكر الشيء نقول a. وبعد أن يصير معروفًا، أو إن كان وحيدًا، نقول the.'},
{k:'err',t:'أخطاء شائعة',s:'',list:[['a apple','an apple','apple تبدأ بصوت a'],['an book','a book','book تبدأ بحرف ساكن'],['I have a pen. A pen is blue.','I have a pen. The pen is blue.','صار القلم معروفًا'],['She is a engineer.','She is an engineer.','engineer تبدأ بصوت e']],cap:'اربط الخطأ بالصوت الأول للكلمة، وتذكر أن the تأتي حين يصير الشيء معروفًا.'}
],
pr:[
['I have ___ apple.','apple تبدأ بصوت a، فنقول an.','an','a','the'],
['She has ___ dog.','dog تبدأ بحرف ساكن، فنقول a.','a','an','the'],
['This is ___ orange.','orange تبدأ بصوت o.','an','a','the'],
['I see ___ cat.','cat تبدأ بحرف ساكن.','a','an','the'],
['He is ___ engineer.','engineer تبدأ بصوت e.','an','a','the']],
ts:[
['___ umbrella','umbrella تبدأ بصوت u.','an','a','the'],
['I have a pen. ___ pen is blue.','صار القلم معروفًا، فنستعمل the.','The','A','An'],
['It is ___ egg.','egg تبدأ بصوت e.','an','a','the'],
['He eats ___ banana.','banana تبدأ بحرف ساكن.','a','an','the'],
['___ sun is hot.','الشمس وحيدة ومعروفة.','The','A','An'],
['She is ___ teacher.','teacher تبدأ بحرف ساكن.','a','an','the']]},

{id:'plural',t:'المفرد والجمع',ic:'📚',sum:'book → books',
sc:[
{k:'intro',t:'واحد أم أكثر؟',s:'نغيّر آخر الكلمة للجمع',img:'group',say:'one book, two *books*',cap:'اسم واحد نسميه مفردًا. وإذا كان أكثر من واحد نسميه جمعًا. وغالبًا نضيف s في آخره.'},
{k:'tbl',t:'قواعد الجمع',s:'',head:['القاعدة','المفرد','الجمع'],rows:[['نضيف s','book','book*s*'],['نضيف es بعد s x ch sh','box / bus / watch','box*es* / bus*es* / watch*es*'],['حرف ساكن + y ← ies','baby','bab*ies*'],['حرف علة + y نضيف s','boy','boy*s*'],['f أو fe ← ves','knife','kni*ves*']],cap:'القاعدة العامة إضافة s. والكلمات المنتهية بأصوات الصفير نضيف لها es. ومع y تحقق من الحرف الذي قبلها.'},
{k:'tbl',t:'جموع شاذة',s:'تُحفظ حفظًا',head:['المفرد','الجمع','المعنى'],rows:[['man','men','رجال'],['woman','women','نساء'],['child','children','أطفال'],['foot','feet','أقدام'],['tooth','teeth','أسنان'],['mouse','mice','فئران'],['fish','fish','أسماك']],cap:'هذه الكلمات لا تأخذ s. احفظها فهي كثيرة الاستعمال، وكلمة fish تبقى كما هي.'},
{k:'err',t:'أخطاء شائعة',s:'',list:[['two childs','two children','جمع شاذ'],['three boxs','three boxes','نضيف es بعد x'],['two babys','two babies','ساكن + y ← ies'],['two mans','two men','جمع شاذ']],cap:'قبل أن تكتب الجمع اسأل: هل هو شاذ؟ هل ينتهي بـ s x ch sh؟ هل ينتهي بـ y؟'}
],
pr:[
['one book, two ___','القاعدة العامة: نضيف s.','books','bookes','bookies'],
['one box, two ___','ينتهي بـ x فنضيف es.','boxes','boxs','boxies'],
['one baby, two ___','حرف ساكن قبل y، فنحولها إلى ies.','babies','babys','babyes'],
['one child, two ___','جمع شاذ.','children','childs','childrens'],
['one boy, two ___','قبل y حرف علة، فنضيف s فقط.','boys','boies','boyes']],
ts:[
['one bus, two ___','ينتهي بـ s فنضيف es.','buses','buss','busies'],
['one tooth, many ___','جمع شاذ.','teeth','tooths','teeths'],
['one watch, two ___','ينتهي بـ ch فنضيف es.','watches','watchs','watchies'],
['one man, three ___','جمع شاذ.','men','mans','manes'],
['Choose the correct sentence.','children هو جمع child.','I see two children.','I see two childs.','I see two childrens.'],
['one fish, two ___','fish لا تتغير في الجمع.','fish','fishs','fishes']]},

{id:'this',t:'this / that / these / those',ic:'👉',sum:'أسماء الإشارة',
sc:[
{k:'intro',t:'أشير إلى شيء',s:'قريب أم بعيد؟ واحد أم كثير؟',img:'boy',say:'*This* is my pen. *That* is a bird.',cap:'نختار كلمة الإشارة بحسب سؤالين: هل الشيء قريب أم بعيد؟ وهل هو واحد أم أكثر؟'},
{k:'tbl',t:'الجدول كله',s:'',head:['','واحد','أكثر من واحد'],rows:[['قريب','this (هذا)','these (هؤلاء)'],['بعيد','that (ذاك)','those (أولئك)']],cap:'this وthese للقريب. that وthose للبعيد. وما كان واحدًا نستعمل معه this أو that، وما كان كثيرًا فthese أو those.'},
{k:'cmp',t:'أمثلة',s:'',a:{h:'قريب منا',ar:'بجانبي',ex:[['*This* is my book.','هذا كتابي'],['*These* are my shoes.','هذه أحذيتي']]},b:{h:'بعيد عنا',ar:'هناك',ex:[['*That* is a mountain.','تلك جبل'],['*Those* are stars.','تلك نجوم']]},note:'نقول This is / That is / These are / Those are',cap:'مع this وthat نقول is. ومع these وthose نقول are لأنها للجمع.'},
{k:'err',t:'أخطاء شائعة',s:'',list:[['This are my books.','These are my books.','الكتب جمع'],['Those is a cat.','That is a cat.','القطة واحدة'],['These is a pen.','This is a pen.','القلم واحد'],['That are my shoes. (near)','These are my shoes.','أحذيتي قريبة وكثيرة']],cap:'عند الخطأ اسأل: واحد أم كثير؟ ثم: قريب أم بعيد؟'}
],
pr:[
['___ is my pen. (in my hand)','قريب وواحد: this.','This','That','These'],
['___ is a bird. (far in the sky)','بعيد وواحد: that.','That','This','Those'],
['___ are my shoes. (near me)','قريب وكثير: these.','These','Those','This'],
['___ are mountains. (far away)','بعيد وكثير: those.','Those','These','That'],
['Look at ___ apples near me.','قريب وكثير: these.','these','those','this']],
ts:[
['___ book on the far shelf is old.','بعيد وواحد: that.','That','This','These'],
['___ cats here are cute.','قريب وكثير: these.','These','Those','That'],
['Choose the correct sentence.','books جمع فنستعمل these.','These are my books.','This are my books.','These is my books.'],
['___ are stars in the sky.','بعيد وكثير: those.','Those','These','This'],
['Is ___ your bag? (I hold it)','قريب وواحد: this.','this','that','those'],
['___ is my teacher. (He is across the room)','بعيد وواحد: that.','That','These','Those']]},

{id:'have',t:'have / has',ic:'🎒',sum:'الفعل يملك',
sc:[
{k:'intro',t:'have و has',s:'لنقول إن عندي شيئًا',img:'boy',say:'I *have* a bike. He *has* a ball.',cap:'نقول have و has حين نتحدث عن امتلاك أو عن وجود شيء عند أحد.'},
{k:'tbl',t:'من يأخذ أيهما؟',s:'',head:['الضمير','الفعل','مثال'],rows:[['I / You / We / They','have','We *have* a car.'],['He / She / It','has','She *has* a cat.'],['اسم مفرد (the dog)','has','The dog *has* a tail.'],['اسم جمع (my friends)','have','My friends *have* bikes.']],cap:'has للمفرد الغائب فقط: he وshe وit. وكل ما عداه يأخذ have.'},
{k:'rule',t:'النفي والسؤال',s:'نستعمل do وdoes',big:['don\'t have','doesn\'t have','Do / Does … have?'],ex:[['I *don\'t have* a bike.','ليس عندي دراجة'],['He *doesn\'t have* a car.','ليس عنده سيارة'],['*Do* you *have* a pen?','هل عندك قلم؟'],['*Does* she *have* a bag?','هل عندها حقيبة؟']],note:'بعد doesn\'t نرجع إلى have ولا نكتب has.',cap:'في النفي والسؤال نستعين بـ do أو does، ويعود الفعل إلى have.'},
{k:'err',t:'أخطاء شائعة',s:'',list:[['He have a bike.','He has a bike.','he تأخذ has'],['She haves a cat.','She has a cat.','لا نقول haves'],['They has books.','They have books.','they تأخذ have'],['He doesn\'t has a car.','He doesn\'t have a car.','بعد doesn\'t نرجع have']],cap:'تذكر: has مع المفرد الغائب فقط، وبعد doesn\'t يعود الفعل إلى have.'}
],
pr:[
['I ___ a bike.','I تأخذ have.','have','has','haves'],
['She ___ a cat.','She تأخذ has.','has','have','haves'],
['They ___ two brothers.','They تأخذ have.','have','has','haves'],
['The dog ___ a long tail.','الكلب واحد، كما نقول he.','has','have','haves'],
['We ___ English today.','We تأخذ have.','have','has','haves']],
ts:[
['He ___ blue eyes.','He تأخذ has.','has','have','haves'],
['My friends ___ new books.','Friends جمع.','have','has','haves'],
['She doesn\'t ___ a car.','بعد doesn\'t نستعمل have.','have','has','having'],
['Choose the correct sentence.','He تأخذ has.','He has a ball.','He have a ball.','He haves a ball.'],
['Ali and I ___ a ball.','Ali and I تعني we.','have','has','haves'],
['The school ___ a big garden.','المدرسة واحدة مثل it.','has','have','haves']]},

{id:'can',t:'can / can\'t',ic:'💪',sum:'القدرة',
sc:[
{k:'intro',t:'ماذا أستطيع أن أفعل؟',s:'can تعني يستطيع',img:'boy',say:'I *can* run. Fish *can\'t* walk.',cap:'نستعمل can لنقول إن أحدًا يستطيع فعل شيء. ونستعمل can\'t لنقول إنه لا يستطيع.'},
{k:'rule',t:'قاعدة can',s:'',big:['can + الفعل الأصلي'],ex:[['I *can* swim.','أستطيع السباحة'],['She *can* speak English.','تستطيع التحدث'],['Birds *can* fly.','الطيور تطير'],['Fish *can\'t* walk.','الأسماك لا تمشي']],note:'can واحدة لكل الضمائر. لا نكتب cans ولا نضيف s للفعل بعدها.',cap:'can لا تتغير أبدًا مع أي ضمير. وبعدها يأتي الفعل بشكله الأصلي من غير s.'},
{k:'rule',t:'السؤال والجواب',s:'نقدم can',big:['Can + الفاعل + الفعل ؟'],ex:[['*Can* you swim?','هل تستطيع السباحة؟'],['Yes, I *can*.','نعم أستطيع'],['No, I *can\'t*.','لا لا أستطيع'],['*Can* a cat fly?','هل تطير القطة؟']],note:'في الجواب نكرر can فقط.',cap:'في السؤال نضع can في أول الجملة. وفي الجواب نقول Yes, I can أو No, I can\'t.'},
{k:'err',t:'أخطاء شائعة',s:'',list:[['She cans swim.','She can swim.','can لا تأخذ s'],['He can plays.','He can play.','بعد can فعل أصلي'],['I can to run.','I can run.','لا نضع to بعد can'],['Can he runs?','Can he run?','بعد can فعل أصلي']],cap:'لا تضع s على can ولا على الفعل بعدها، ولا تضع to.'}
],
pr:[
['I ___ swim.','can تعبر عن القدرة.','can','cans','can to'],
['She can ___ English.','بعد can فعل أصلي.','speak','speaks','speaking'],
['Birds ___ fly.','الطيور تستطيع الطيران.','can','can\'t','cans'],
['Fish ___ walk.','الأسماك لا تمشي.','can\'t','can','cans'],
['___ you help me?','في السؤال نبدأ بـ can.','Can','Do','Are']],
ts:[
['He can ___ fast.','بعد can فعل أصلي.','run','runs','running'],
['Choose the correct sentence.','can لا تأخذ s.','She can swim.','She cans swim.','She can swims.'],
['The baby ___ walk yet.','الطفل الرضيع لا يمشي.','can\'t','can','cans'],
['Can a cat fly? No, it ___.','القطة لا تطير.','can\'t','can','doesn\'t'],
['Choose the correct question.','بعد can فعل أصلي.','Can he swim?','Can he swims?','Does he can swim?'],
['My dad ___ drive a car.','can مع كل الضمائر.','can','cans','is can']]},

{id:'pres',t:'المضارع البسيط',ic:'🔁',sum:'العادات والحقائق',
sc:[
{k:'intro',t:'نستعمله للعادات والحقائق',s:'ما نفعله دائمًا',img:'boy',say:'I *play* football every day.',cap:'نستعمل المضارع البسيط للكلام عن عاداتنا مثل I play every day، وعن الحقائق مثل The sun rises in the east.'},
{k:'cmp',t:'القاعدة الذهبية',s:'من يأخذ s؟',a:{h:'I / You / We / They',ar:'الفعل كما هو',ex:[['I *play* football.','ألعب'],['They *eat* rice.','يأكلون']]},b:{h:'He / She / It',ar:'نضيف s للفعل',ex:[['He *plays* football.','يلعب'],['She *eats* rice.','تأكل']]},cap:'مع He وShe وIt وكل اسم مفرد نضيف s في آخر الفعل. ومع بقية الضمائر يبقى الفعل كما هو.'},
{k:'tbl',t:'طريقة إضافة s',s:'',head:['القاعدة','الفعل','مع he/she'],rows:[['الغالب: s','play','play*s*'],['ينتهي بـ s sh ch x o: es','watch / wash / go','watch*es* / wash*es* / go*es*'],['ساكن + y: ies','study','stud*ies*'],['فعل شاذ','have','*has*']],cap:'للغالب نضيف s. وللأفعال المنتهية بأصوات الصفير أو o نضيف es. وfy تتحول إلى ies بعد حرف ساكن.'},
{k:'rule',t:'كلمات تدل على المضارع',s:'',big:['always','usually','every day','sometimes','never'],ex:[['I *always* brush my teeth.','دائمًا'],['He *usually* walks to school.','غالبًا'],['We eat *every day*.','كل يوم'],['She *never* eats fish.','أبدًا']],note:'هذه الكلمات تعطيك إشارة إلى المضارع البسيط.',cap:'حين ترى هذه الكلمات فاعلم أن الجملة عادة أو حقيقة، فاستعمل المضارع البسيط.'},
{k:'err',t:'أخطاء شائعة',s:'',list:[['He like milk.','He likes milk.','he تأخذ s'],['She watchs TV.','She watches TV.','watch تأخذ es'],['They plays football.','They play football.','they بلا s'],['My dad go to work.','My dad goes to work.','go تأخذ es']],cap:'اسأل نفسك: هل الفاعل He أو She أو It؟ إن كان كذلك فأضف s أو es.'}
],
pr:[
['He ___ football every day.','He تأخذ s.','plays','play','playing'],
['I ___ milk every morning.','I بلا s.','drink','drinks','drinking'],
['She ___ TV at night.','watch تأخذ es مع she.','watches','watchs','watch'],
['They ___ to school by bus.','They بلا s.','go','goes','going'],
['My father ___ to work.','My father مثل he، وgo تأخذ es.','goes','go','going']],
ts:[
['The cat ___ fish.','القطة مفرد.','eats','eat','eating'],
['We ___ English.','We بلا s.','study','studies','studying'],
['She ___ her teeth every day.','brush تأخذ es.','brushes','brush','brushs'],
['Choose the correct sentence.','He تأخذ s.','He likes tea.','He like tea.','He liking tea.'],
['My sister ___ English.','ساكن + y ← ies.','studies','studys','study'],
['Birds ___ in the sky.','Birds جمع.','fly','flies','flying']]}
);
