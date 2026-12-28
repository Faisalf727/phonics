ST.push(
{id:'wh',t:'أدوات السؤال',ic:'🤔',sum:'What, Who, Where, When, Why, How',
sc:[
{k:'intro',t:'أسئلة تبدأ بكلمة',s:'كل كلمة تسأل عن شيء',img:'girl',say:'*Where* do you live?',cap:'كلمات السؤال تأتي في بداية الجملة، ولكل كلمة منها نوع من الجواب. اعرف ماذا تسأل عنه كل كلمة.'},
{k:'tbl',t:'كلمات السؤال',s:'',head:['الكلمة','تسأل عن','مثال'],rows:[['What','شيء','*What* is this?'],['Who','شخص','*Who* is he?'],['Where','مكان','*Where* is the bag?'],['When','وقت','*When* do you play?'],['Why','سبب (الجواب because)','*Why* are you late?'],['How','طريقة / حال','*How* are you?']],cap:'ما نسأل عنه يحدد الكلمة: شيء، شخص، مكان، وقت، سبب، أو طريقة.'},
{k:'tbl',t:'كلمات مركبة',s:'',head:['الكلمة','تسأل عن','مثال'],rows:[['How many','العدد','*How many* books do you have?'],['How old','العمر','*How old* are you?'],['How much','السعر / الكمية','*How much* is it?'],['Whose','الملكية','*Whose* bag is this?'],['What time','الساعة','*What time* is it?']],cap:'هذه الكلمات المركبة مفيدة جدًا في الحياة اليومية، فتدرب على نطقها.'},
{k:'err',t:'أخطاء شائعة',s:'',list:[['Where you live?','Where do you live?','نحتاج do'],['What your name?','What is your name?','نحتاج is'],['Why you are sad?','Why are you sad?','نقدم are'],['How many book?','How many books?','بعد many جمع']],cap:'بعد كلمة السؤال نضع الفعل المساعد: do أو does أو did أو is أو are، ثم الفاعل.'}
],
pr:[
['___ is your name?','نسأل عن شيء: What.','What','Who','Where'],
['___ is your teacher? Mr. Ali.','نسأل عن شخص: Who.','Who','What','When'],
['___ do you live? In Hail.','نسأل عن مكان: Where.','Where','When','Why'],
['___ do you go to school? At 7.','نسأل عن وقت: When.','When','Where','Who'],
['___ are you late? Because the bus was late.','نسأل عن سبب: Why.','Why','How','What']],
ts:[
['___ old are you?','نسأل عن العمر: How old.','How','What','Who'],
['___ many books do you have?','نسأل عن العدد: How many.','How','What','Which'],
['___ is this? It is a pen.','نسأل عن شيء: What.','What','Who','Where'],
['___ bag is this? It is mine.','نسأل عن الملكية: Whose.','Whose','Who','What'],
['___ do you go to school? By bus.','نسأل عن الطريقة: How.','How','Where','Who'],
['___ is he? He is in the garden.','نسأل عن مكان: Where.','Where','Who','Why']]},

{id:'prep',t:'حروف الجر',ic:'📍',sum:'in, on, under, next to...',
sc:[
{k:'intro',t:'أين الشيء؟',s:'حروف الجر تحدد المكان',img:'cat',say:'The cat is *under* the table.',cap:'حروف الجر تخبرنا أين الشيء بالنسبة لشيء آخر. تعلم أشهرها ثم تعلم حروف الزمن.'},
{k:'tbl',t:'حروف المكان',s:'',head:['الحرف','معناه','مثال'],rows:[['in','داخل','The pen is *in* the box.'],['on','فوق (ملامس)','The book is *on* the desk.'],['under','تحت','The cat is *under* the chair.'],['next to','بجانب','He sits *next to* me.'],['between','بين اثنين','The shop is *between* the school and the mosque.'],['behind','خلف','The garden is *behind* the house.'],['in front of','أمام','The teacher is *in front of* the class.']],cap:'اربط كل حرف بصورة في ذهنك: in داخل صندوق، on فوق مكتب، under تحت كرسي.'},
{k:'tbl',t:'حروف الزمن',s:'at · on · in',head:['الحرف','نستعمله مع','مثال'],rows:[['at','الساعة','*at* 7 o\'clock'],['on','الأيام والتواريخ','*on* Sunday'],['in','الشهور والسنين والفصول','*in* June / *in* 2025 / *in* summer'],['in the','أجزاء اليوم','*in the* morning']],cap:'at للساعة، on لليوم، in للشهر والسنة والفصل. وفي الصباح in the morning، لكن في الليل at night.'},
{k:'err',t:'أخطاء شائعة',s:'',list:[['I wake up in 6 o\'clock.','I wake up at 6 o\'clock.','الساعة مع at'],['We have English at Sunday.','We have English on Sunday.','اليوم مع on'],['My birthday is on June.','My birthday is in June.','الشهر مع in'],['The pen is at the desk.','The pen is on the desk.','فوق المكتب on']],cap:'تذكر الثلاثية: at للساعة، on لليوم، in للشهر.'}
],
pr:[
['The pen is ___ the desk. (on top)','فوق مع ملامسة: on.','on','in','under'],
['The cat is ___ the box. (inside)','داخل: in.','in','on','at'],
['The ball is ___ the table. (below)','تحت: under.','under','on','in'],
['I wake up ___ 6 o\'clock.','للساعة: at.','at','in','on'],
['My birthday is ___ June.','للشهر: in.','in','on','at']],
ts:[
['We have English ___ Sunday.','لليوم: on.','on','in','at'],
['The school is ___ the mosque and the shop.','بين اثنين: between.','between','behind','under'],
['He sits ___ me.','بجانب: next to.','next to','under','between'],
['The teacher stands ___ the class.','أمام: in front of.','in front of','behind','under'],
['I was born ___ 2015.','للسنة: in.','in','on','at'],
['Choose the correct sentence.','أجزاء اليوم مع in the.','I study in the morning.','I study at the morning.','I study on the morning.']]},

{id:'comp',t:'الصفات والمقارنة',ic:'⚖️',sum:'big, bigger, the biggest',
sc:[
{k:'intro',t:'الصفة تصف الاسم',s:'a big car · The car is big',img:'boy',say:'This is a *big* car.',cap:'الصفة كلمة تصف الاسم مثل big وred وhappy. تأتي قبل الاسم، أو بعد is وare.'},
{k:'tbl',t:'المقارنة',s:'نقارن بين شيئين بـ than',head:['الصفة','القاعدة','المقارنة'],rows:[['tall (قصيرة)','نضيف er','tall*er* than'],['big (علة + ساكن)','نكرر ثم er','big*ger* than'],['happy (ساكن + y)','y ← ier','happ*ier* than'],['interesting (طويلة)','نضع more','*more* interesting than'],['good','شاذة','*better* than'],['bad','شاذة','*worse* than']],cap:'الصفات القصيرة نضيف لها er. والطويلة نضع قبلها more. وبعدها دائمًا than. وgood وbad شاذتان.'},
{k:'tbl',t:'الأعلى (التفضيل)',s:'نقارن بين ثلاثة فأكثر',head:['الصفة','التفضيل','مثال'],rows:[['tall','the tall*est*','He is *the tallest*.'],['big','the big*gest*','It is *the biggest*.'],['happy','the happ*iest*','She is *the happiest*.'],['interesting','the *most* interesting','*the most interesting* book'],['good','the *best*','*the best* day'],['bad','the *worst*','*the worst* day']],cap:'للأعلى نضع the قبل الصفة ونضيف est للقصيرة، أو most للطويلة.'},
{k:'err',t:'أخطاء شائعة',s:'',list:[['more big','bigger','القصيرة تأخذ er'],['more bigger','bigger','لا نجمع الطريقتين'],['gooder','better','good شاذة'],['an elephant is bigger from a cat','an elephant is bigger than a cat','نستعمل than']],cap:'اختر طريقة واحدة فقط: er مع القصيرة، more مع الطويلة، ولا تجمعهما أبدًا.'}
],
pr:[
['An elephant is ___ than a cat.','big صفة قصيرة، نكرر g ونضيف er.','bigger','more big','biggest'],
['Ali is ___ than Omar. (tall)','tall قصيرة: er.','taller','more tall','tallest'],
['This book is ___ than that one. (interesting)','صفة طويلة: more.','more interesting','interestinger','most interesting'],
['Summer is ___ than winter. (hot)','نكرر t ونضيف er.','hotter','hoter','more hot'],
['Which word is an adjective?','happy تصف الاسم.','happy','run','ball']],
ts:[
['She is the ___ girl in class. (tall)','التفضيل: the + est.','tallest','taller','most tall'],
['good → ___','better شاذة.','better','gooder','more good'],
['Choose the correct sentence.','صفة قصيرة: er وبعدها than.','A car is faster than a bike.','A car is more fast than a bike.','A car is fastest than a bike.'],
['This is the ___ day of my life. (happy)','y ← iest.','happiest','happyest','most happy'],
['bad → ___','worse شاذة.','worse','badder','more bad'],
['Choose the correct sentence.','نستعمل than بعد المقارنة.','He is taller than me.','He is taller from me.','He is taller then me.']]},

{id:'poss',t:'الملكية',ic:'🎒',sum:'my, your, his, her, \'s',
sc:[
{k:'intro',t:'لمن هذا؟',s:'صفات الملكية قبل الاسم',img:'group',say:'This is *my* bag. That is *her* bag.',cap:'نستعمل صفات الملكية لنقول إن شيئًا يخص أحدًا. وهي تأتي قبل الاسم دائمًا.'},
{k:'tbl',t:'صفات الملكية',s:'',head:['الضمير','الملكية','مثال'],rows:[['I','my','*my* book'],['You','your','*your* pen'],['He','his','*his* bag'],['She','her','*her* hat'],['It','its','*its* tail'],['We','our','*our* school'],['They','their','*their* teacher']],cap:'لكل ضمير صفة ملكية خاصة به. تذكر: its بلا فاصلة عليا، لأن it\'s معناها it is.'},
{k:'rule',t:'ملكية الاسم: \'s',s:'نضيف \'s إلى صاحب الشيء',big:['اسم + \'s + الشيء'],ex:[['This is *Ahmad\'s* book.','كتاب أحمد'],['That is *Sara\'s* bag.','حقيبة سارة'],['The *cat\'s* tail is long.','ذيل القطة'],['*My father\'s* car is new.','سيارة أبي']],note:'للجمع المنتهي بـ s نضع الفاصلة بعده: the boys\' room.',cap:'نضيف \'s بعد صاحب الشيء، ثم نذكر الشيء. وهكذا نقول Ahmad\'s book بدل the book of Ahmad.'},
{k:'err',t:'أخطاء شائعة',s:'',list:[['She has a cat. His cat is white.','She has a cat. Her cat is white.','she ← her'],['Ahmads book','Ahmad\'s book','نضيف \'s'],['The cat drinks it\'s milk.','The cat drinks its milk.','its بلا فاصلة'],['They love there school.','They love their school.','their للملكية']],cap:'احذر من its وit\'s، ومن their وthere، فهما يتشابهان في النطق ويختلفان في المعنى.'}
],
pr:[
['I have a bag. ___ bag is red.','I ← my.','My','Her','Your'],
['She has a cat. ___ cat is white.','She ← her.','Her','His','My'],
['This is ___ book. (Ahmad)','نضيف \'s.','Ahmad\'s','Ahmads','Ahmads\''],
['We love ___ school.','we ← our.','our','their','my'],
['They love ___ teacher.','they ← their.','their','our','her']],
ts:[
['He washes ___ hands.','he ← his.','his','her','its'],
['The cat drinks ___ milk.','it ← its.','its','it\'s','their'],
['The pen is Sara\'s. It is ___ pen.','Sara أنثى فنقول her.','her','his','their'],
['Choose the correct phrase.','نضيف \'s.','Ahmad\'s book','Ahmads book','Ahmads\' book'],
['You have a pen. It is ___ pen.','you ← your.','your','my','his'],
['Which word is not a possessive?','she ضمير وليست ملكية.','she','my','her']]}
);
