window.ST=window.ST||[];
/* سؤال: [نص, التفسير, الصحيحة, خطأ1, خطأ2, ...]  — الخيار الأول هو الصحيح ويُخلَط وقت العرض. علامة *كلمة* للتمييز */
ST.push(
{id:'pron',t:'الضمائر',ic:'🙋',sum:'I, you, he, she, it, we, they',
sc:[
{k:'intro',t:'لماذا نحتاج الضمير؟',s:'الضمير كلمة صغيرة تقوم مقام الاسم',img:'boy',say:'Ahmad is tall. *He* is happy.',cap:'لو كررنا اسم أحمد في كل جملة لصار الكلام ثقيلًا. نستبدل الاسم بضمير قصير فنقول He بدل Ahmad.'},
{k:'tbl',t:'الضمائر السبعة',s:'احفظها بمعانيها',head:['الضمير','معناه','مثال'],rows:[['I','أنا','*I* am a student.'],['You','أنت / أنتم','*You* are kind.'],['He','هو (ولد أو رجل)','*He* is tall.'],['She','هي (بنت أو امرأة)','*She* is nice.'],['It','هو/هي (حيوان أو شيء)','*It* is a cat.'],['We','نحن','*We* are friends.'],['They','هم / هن','*They* are happy.']],cap:'سبعة ضمائر تكفي للحديث عن أي شخص أو شيء. انظر كيف يتغير الضمير بتغير من نتحدث عنه.'},
{k:'cmp',t:'He و She و It',s:'نسأل: عن من أتكلم؟',a:{h:'He / She',ar:'للإنسان',ex:[['Ali is a boy. *He* is tall.','علي ولد. هو طويل.'],['Sara is a girl. *She* is kind.','سارة بنت. هي طيبة.']]},b:{h:'It',ar:'للحيوان والأشياء',ex:[['The cat is small. *It* is cute.','القطة صغيرة. هي لطيفة.'],['The book is new. *It* is red.','الكتاب جديد. هو أحمر.']]},cap:'للولد He وللبنت She. أما الحيوان والأشياء كلها فنقول عنها It، ولا نقول He للكتاب أبدًا.'},
{k:'cmp',t:'We و They',s:'السؤال: هل أنا منهم؟',a:{h:'We',ar:'أنا ومعي غيري',ex:[['Sara and I play. *We* play.','أنا وسارة نلعب. نحن نلعب.']]},b:{h:'They',ar:'جماعة ليس فيها أنا',ex:[['Ali and Omar play. *They* play.','علي وعمر يلعبان. هم يلعبان.'],['The cats sleep. *They* sleep.','القطط تنام. هي تنام.']]},cap:'إن كنت أنا من الجماعة فنقول We. وإن لم أكن منهم فنقول They، وهي تصلح للأشياء الكثيرة أيضًا.'},
{k:'err',t:'أخطاء شائعة',s:'تعلّم من الخطأ',list:[['He is a girl.','She is a girl.','الفتاة She'],['The cat is hungry. She is hungry.','It is hungry.','الحيوان It'],['i am happy.','I am happy.','حرف I دائمًا كبير'],['Ali and I play. They play.','We play.','أنا منهم، إذن We']],cap:'هذه أربعة أخطاء يقع فيها الطلاب كثيرًا. اقرأ الخطأ ثم الصواب وتذكر السبب.'}
],
pr:[
['Ali is my friend. ___ is kind.','علي ولد، فنستعمل He.','He','She','It'],
['Sara and I are in class. ___ are happy.','أنا من الجماعة، فنقول We.','We','They','You'],
['The pen is red. ___ is on the desk.','القلم شيء، فنستعمل It.','It','He','She'],
['Ali and Omar are brothers. ___ play football.','أنا لست منهم، فنقول They.','They','We','He'],
['Fatima is a teacher. ___ is nice.','فاطمة امرأة، فنستعمل She.','She','He','It']],
ts:[
['Which word replaces "my mother"?','الأم أنثى فنستعمل She.','She','He','It','They'],
['Choose the correct sentence.','حرف I يُكتب كبيرًا دائمًا.','I am happy.','i am happy.','i Am happy.'],
['The dogs are big. ___ are strong.','الكلاب كثيرة، فنستعمل They.','They','It','He'],
['I talk to my friend and say: "___ are my best friend."','أخاطب صديقي، فنستعمل You.','You','He','They'],
['My car is new. ___ is fast.','السيارة شيء، فنستعمل It.','It','He','She'],
['Ahmad and I play. ___ play together.','أنا منهم، فنقول We.','We','They','I']]},

{id:'be',t:'am / is / are',ic:'🟰',sum:'فعل الكينونة في الحاضر',
sc:[
{k:'intro',t:'فعل to be',s:'يربط بين الاسم وصفته',img:'girl',say:'I *am* happy. She *is* kind.',cap:'في العربية نقول أنا سعيد دون فعل. أما في الإنجليزية فلا بد من كلمة وسط هي am أو is أو are.'},
{k:'tbl',t:'من يأخذ أي فعل؟',s:'لكل ضمير فعله',head:['الضمير','الفعل','مثال'],rows:[['I','am','I *am* a boy.'],['He / She / It','is','She *is* my sister.'],['You / We / They','are','They *are* friends.'],['اسم مفرد (book)','is','The book *is* new.'],['اسم جمع (books)','are','The books *are* new.']],cap:'I مع am فقط. المفرد الغائب مع is. وأي ضمير جمع، أو You، مع are. والاسم المفرد مثل he، والاسم الجمع مثل they.'},
{k:'rule',t:'النفي والسؤال',s:'نضيف not، أو نقلب الترتيب',big:['am / is / are + not','Is / Are + الفاعل ؟'],ex:[['She is *not* tired.','هي ليست متعبة.'],['I am *not* late.','أنا لست متأخرًا.'],['*Are* you ready?','هل أنت مستعد؟'],['*Is* he a doctor?','هل هو طبيب؟']],note:'في السؤال نقدّم الفعل على الفاعل.',cap:'للنفي نضع not بعد الفعل. وللسؤال نضع الفعل في بداية الجملة، مثل Is he، بدل He is.'},
{k:'rule',t:'الاختصارات',s:'نستعملها في الكلام اليومي',big:['I\'m','He\'s','They\'re'],ex:[['*I\'m* ready.','I am ready.'],['*She\'s* a nurse.','She is a nurse.'],['*We\'re* late.','We are late.'],['It *isn\'t* big.','It is not big.']],note:'الفاصلة العليا مكان الحرف المحذوف.',cap:'نختصر الكلمتين في كلمة واحدة، ونضع فاصلة عليا مكان الحرف المحذوف.'},
{k:'err',t:'أخطاء شائعة',s:'',list:[['He are tall.','He is tall.','He تأخذ is'],['I is happy.','I am happy.','I تأخذ am'],['They is friends.','They are friends.','They تأخذ are'],['She no is tired.','She is not tired.','not بعد الفعل']],cap:'أكثر خطأ هو أخذ الفعل الخطأ مع الضمير. اربط كل ضمير بفعله.'}
],
pr:[
['I ___ a student.','I تأخذ am دائمًا.','am','is','are'],
['She ___ my sister.','She ضمير مفرد غائب، فنستعمل is.','is','am','are'],
['They ___ in the classroom.','They جمع، فنستعمل are.','are','is','am'],
['The book ___ on the desk.','الكتاب واحد، فنستعمل is كما مع it.','is','are','am'],
['We ___ happy.','We جمع، فنستعمل are.','are','is','am']],
ts:[
['My friends ___ at school.','Friends جمع، فنستعمل are.','are','is','am'],
['Choose the correct sentence.','He تأخذ is.','He is tall.','He are tall.','He am tall.'],
['I ___ not hungry.','I تأخذ am حتى في النفي.','am','is','are'],
['___ she a doctor?','في السؤال نقدم is على she.','Is','Are','Am'],
['You ___ my best friend.','You تأخذ are.','are','is','am'],
['Choose the correct question.','في السؤال يأتي الفعل أولًا.','Is Ali in the garden?','Ali is in the garden?','Is in the garden Ali?']]},

{id:'wasw',t:'was / were',ic:'⏪',sum:'الماضي من to be',
sc:[
{k:'intro',t:'was و were',s:'للحديث عما كان',img:'boy',say:'Yesterday I *was* at home.',cap:'was وwere هما الشكل الماضي لـ am وis وare. نستعملهما حين نتحدث عن أمس أو عن زمن مضى.'},
{k:'tbl',t:'من يأخذ أيهما؟',s:'',head:['الضمير','الماضي','مثال'],rows:[['I','was','I *was* tired.'],['He / She / It','was','She *was* in Hail.'],['You / We / They','were','We *were* late.']],cap:'was للمفرد: I وhe وshe وit. أما You وwe وthey والجمع فتأخذ were.'},
{k:'rule',t:'النفي والسؤال',s:'',big:['was not = wasn\'t','were not = weren\'t'],ex:[['He *wasn\'t* at school.','لم يكن في المدرسة.'],['They *weren\'t* happy.','لم يكونوا سعداء.'],['*Were* you at home?','هل كنت في البيت؟'],['*Was* she sick?','هل كانت مريضة؟']],note:'كلمات تدل على الماضي: yesterday, last week, ago.',cap:'نفعل هنا مثلما فعلنا في الحاضر: not بعد الفعل للنفي، وتقديم الفعل للسؤال.'},
{k:'err',t:'أخطاء شائعة',s:'',list:[['I were happy.','I was happy.','I تأخذ was'],['They was late.','They were late.','They تأخذ were'],['Yesterday I am sick.','Yesterday I was sick.','yesterday تعني ماضيًا'],['Was you there?','Were you there?','You تأخذ were']],cap:'تأمل الأخطاء الأربعة ولاحظ كلمة الزمن مثل yesterday.'}
],
pr:[
['Yesterday I ___ at home.','الزمن ماضٍ وI تأخذ was.','was','were','am'],
['They ___ happy yesterday.','They جمع في الماضي، فنقول were.','were','was','are'],
['The cat ___ on the sofa last night.','القطة مفرد في الماضي، فنقول was.','was','were','is'],
['We ___ in the park last week.','We تأخذ were.','were','was','are'],
['You ___ late yesterday.','You تأخذ were حتى مع الفرد.','were','was','is']],
ts:[
['She ___ sick last week.','She مفرد في الماضي: was.','was','were','is'],
['The books ___ on the table last night.','الكتب جمع في الماضي: were.','were','was','are'],
['___ you at school yesterday?','You تأخذ were.','Were','Was','Are'],
['He ___ not at home yesterday.','He تأخذ was.','was','were','is'],
['Choose the correct sentence.','I تأخذ was.','I was happy.','I were happy.','I are happy.'],
['Which sentence is in the past?','كلمة was تدل على الماضي.','She was at school.','She is at school.','She will be at school.']]}
);
