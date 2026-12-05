import type { FAQEntry, Language } from './types';
import type { Exercise, TopicContent } from './content';

/**
 * KNOWLEDGE PACK 1 - extra mental-health topics, psychoeducation FAQs and exercises.
 *
 * HOW TO EXTEND: add a topic by (1) adding phrases to PACK_ROWS, (2) adding its replies to PACK_CONTENT (en and sw),
 * (3) optionally adding FAQs to PACK_FAQ. Then run `npm run build:sql -w @wellbeing/engine` to regenerate the
 * Supabase migration so reviewers can edit the same content in the admin page.
 *
 * ALL TEXT IS STARTER COPY. Every item needs clinical review and a named source (WHO mhGAP, WHO Self-Help Plus,
 * Kenya Ministry of Health guidance, or your counsellors' protocols) before launch. Kiswahili needs native review.
 */
export const PACK_STATUS = 'needs_review' as const;
export const PACK_SOURCE = 'Wellbeing Check knowledge pack 1 (starter copy; cite WHO mhGAP / Kenya MoH after clinical review)';

export type Row = [topic: string, lang: Language, weight: number, phrases: string[]];

export const PACK_TOPICS: { id: string; title: string; description: string }[] = [
  { id: 'social_anxiety', title: 'Social anxiety', description: 'Fear of judgement, speaking in public, being around people' },
  { id: 'trauma', title: 'Trauma and distressing memories', description: 'Flashbacks, reliving, being on guard after a frightening event' },
  { id: 'ocd', title: 'Intrusive thoughts and checking', description: 'Unwanted repeating thoughts, compulsions' },
  { id: 'perfectionism', title: 'Perfectionism and fear of failure', description: 'Never feeling good enough, fear of mistakes' },
  { id: 'psychosis', title: 'Unusual experiences (voices, paranoia)', description: 'Warning signs that need a clinician' },
  { id: 'mania', title: 'Very high energy with little sleep', description: 'Possible mania; needs clinical assessment' },
  { id: 'eating', title: 'Eating concerns', description: 'Restricting, bingeing, purging, fear of weight gain' },
  { id: 'body_image', title: 'Body image', description: 'Feeling unhappy with appearance' },
  { id: 'identity', title: 'Identity and acceptance', description: 'Sexuality, gender identity, fitting in' },
  { id: 'gambling', title: 'Betting and gambling', description: 'Sports betting, casino and online games' },
  { id: 'screen_use', title: 'Phone, gaming and porn overuse', description: 'Compulsive use of screens' },
  { id: 'postpartum', title: 'Pregnancy, birth and baby', description: 'Postpartum mood, miscarriage, new parents' },
  { id: 'chronic_illness', title: 'Living with illness', description: 'Chronic illness, HIV, diagnosis distress' },
  { id: 'spiritual', title: 'Faith, guilt and shame', description: 'Spiritual distress, guilt, shame' },
  { id: 'helping_friend', title: 'Supporting a friend', description: 'Worried about someone else' },
];

export const PACK_ROWS: Row[] = [
  ['social_anxiety', 'en', 4, ['social anxiety', 'afraid of people', 'scared of people', 'scared to speak', 'public speaking', 'presentation*', 'embarrass*', 'judged', 'nervous around people', 'nervous speaking', 'speaking in class', 'judge me', 'judging me', 'avoid people', 'cant talk to people', "can't talk to people", 'cant speak in class', "can't speak in class", 'blush*', 'shy']],
  ['social_anxiety', 'sw', 4, ['naogopa watu', 'naogopa kuongea mbele ya watu', 'aibu', 'nashindwa kuongea darasani', 'nahukumiwa']],
  ['trauma', 'en', 5, ['trauma*', 'flashback*', 'ptsd', 'keep reliving', 'reliving', 'cant forget what happened', "can't forget what happened", 'since the accident', 'since the attack', 'jumpy', 'on guard', 'witnessed', 'nightmares about', 'what happened to me']],
  ['trauma', 'sw', 5, ['kiwewe', 'nakumbuka ajali', 'siwezi kusahau yaliyotokea', 'ndoto mbaya kuhusu', 'yaliyonitokea']],
  ['ocd', 'en', 4, ['ocd', 'intrusive thought*', 'unwanted thought*', 'compulsion*', 'obsessive', 'keep checking', 'checking again and again', 'washing my hands', 'same thought', 'cant stop thinking about', "can't stop thinking about"]],
  ['ocd', 'sw', 4, ['mawazo yasiyotakiwa', 'narudia kuangalia', 'nanawa mikono kila mara', 'mawazo yanarudia']],
  ['perfectionism', 'en', 4, ['perfectionis*', 'never good enough', 'cant make mistakes', "can't make mistakes", 'fear of failing', 'fear of failure', 'afraid to fail', 'have to be perfect', 'nothing i do is enough', 'high standards']],
  ['perfectionism', 'sw', 4, ['nahofia kushindwa', 'lazima iwe kamili', 'hakuna ninachofanya kinatosha']],
  ['psychosis', 'en', 6, ['hearing voices', 'hear voices', 'voices in my head', 'seeing things', 'people are watching me', 'someone is following me', 'they are after me', 'being watched', 'paranoid', 'paranoia', 'controlling my thoughts', 'reading my thoughts']],
  ['psychosis', 'sw', 6, ['nasikia sauti', 'naona vitu', 'wananifuata', 'wananichunguza', 'nahisi nafuatiliwa', 'sauti kichwani']],
  ['mania', 'en', 6, ['bipolar', 'manic', 'mania', 'havent slept in days', "haven't slept in days", 'no need to sleep', 'feel invincible', 'spending spree', 'never felt so good']],
  ['mania', 'sw', 6, ['sijalala siku nyingi', 'nimejaa nguvu sana', 'sihitaji kulala']],
  ['eating', 'en', 6, ['eating disorder', 'binge eating', 'purging', 'making myself vomit', 'starving myself', 'anorex*', 'bulimi*', 'afraid of gaining weight', 'scared of gaining weight', 'skip meals to lose weight', 'overeating', 'cant stop eating', "can't stop eating"]],
  ['eating', 'sw', 6, ['siwezi kula', 'nakula kupita kiasi', 'naogopa kunenepa', 'najitapisha']],
  ['body_image', 'en', 4, ['body image', 'hate my body', 'insecure about my', 'feel fat', 'look fat', 'too fat', 'too thin', 'pimples', 'acne', 'skin bleaching']],
  ['body_image', 'sw', 4, ['sijipendi mwili', 'mwili wangu', 'nina aibu na mwili']],
  ['identity', 'en', 5, ['lgbt*', 'gay', 'lesbian', 'bisexual', 'transgender', 'coming out', 'my sexuality', 'sexual orientation', 'gender identity', 'closeted', 'questioning my']],
  ['identity', 'sw', 5, ['mapenzi ya jinsia moja', 'jinsia yangu', 'kujitambulisha']],
  ['gambling', 'en', 5, ['gambling', 'betting', 'sportpesa', 'betika', 'odibets', 'aviator', 'casino', 'lost my bet', 'chasing losses', 'bets']],
  ['gambling', 'sw', 5, ['kubeti', 'kamari', 'nimeweka bet', 'nimepoteza bet']],
  ['screen_use', 'en', 4, ['on my phone all day', 'tiktok', 'doomscroll*', 'social media addiction', 'cant put my phone down', "can't put my phone down", 'gaming all night', 'video games', 'porn*', 'addicted to my phone']],
  ['screen_use', 'sw', 4, ['siwezi kuacha simu', 'napoteza muda kwenye simu', 'michezo ya video']],
  ['postpartum', 'en', 5, ['postpartum', 'after giving birth', 'after the baby', 'new mother', 'new mum', 'pregnan*', 'miscarriage', 'baby blues', 'my baby']],
  ['postpartum', 'sw', 5, ['baada ya kujifungua', 'mimba', 'mtoto mchanga', 'nimepoteza mimba']],
  ['chronic_illness', 'en', 4, ['chronic illness', 'hiv', 'diagnosed with', 'cancer', 'diabetes', 'epilepsy', 'sickle cell', 'long term illness', 'my diagnosis', 'arvs']],
  ['chronic_illness', 'sw', 4, ['nimegunduliwa na', 'ugonjwa sugu', 'ukimwi', 'saratani', 'kisukari']],
  ['spiritual', 'en', 3, ['lost my faith', 'my faith', 'praying', 'prayer', 'guilty', 'guilt', 'ashamed', 'shame', 'sinned', 'spiritual', 'god is punishing']],
  ['spiritual', 'sw', 3, ['imani', 'dhambi', 'nimetenda dhambi', 'nina hatia', 'mungu ananiadhibu']],
  ['helping_friend', 'en', 5, ['my friend is', 'my friend has', 'help a friend', 'helping a friend', 'worried about my friend', 'friend is depressed', 'my roommate is', 'someone i know', 'how can i help']],
  ['helping_friend', 'sw', 5, ['rafiki yangu anaumwa', 'namsaidiaje rafiki', 'nina wasiwasi kuhusu rafiki yangu', 'rafiki yangu ana']],
];

const C = (reflect: string[], validate: string[], steps: string[], questions: string[], exercise?: string, chips?: string[]): TopicContent => ({ reflect, validate, steps, questions, exercise, chips });

export const PACK_CONTENT: Record<'en' | 'sw', Record<string, TopicContent>> = {
  en: {
    social_anxiety: C(
      ['Feeling nervous around people or when speaking up can be really draining.', 'Worrying about being judged is very common, and it can make everyday things like class feel hard.'],
      ['Many people feel this, even those who look confident.'],
      ['Start with a very small step, like saying one sentence in a group or greeting one person. Repeat it until it feels easier, then go a step up.', 'Before a presentation, slow your breathing (in for four, out for six) and rehearse the first two sentences out loud, because the start is usually the hardest part.', 'Try not to avoid the situation completely. Avoiding brings short relief but makes the fear grow over time.'],
      ['What situation makes you most nervous: speaking in class, meeting new people, or being watched?', 'What do you worry will happen in those moments?', 'Is there a friendly person who could practise with you first?'],
      'muscle_relax', ['Help me relax before a presentation', 'Guide me through breathing']),
    trauma: C(
      ['I am sorry you went through that. It makes sense that it is still affecting you.', 'Reliving something frightening can be exhausting and unsettling.'],
      ['These reactions are common after frightening events. They are your mind and body trying to cope, and they are not a sign of weakness.'],
      ['When a memory or flashback hits, try grounding: name 5 things you can see, 4 you can touch, 3 you can hear. It reminds your body that you are safe now.', 'You do not have to tell anyone every detail. Talking with a trained counsellor at your own pace is often what helps most, and you stay in control of how much you share.', 'Keep to simple routines (meals, sleep, a short walk) while things feel unsettled.'],
      ['Would you like to tell me a little about how it is affecting you day to day?', 'Do you have someone you feel safe with?', 'Have the memories or nightmares been getting better, staying the same, or getting worse?'],
      'grounding', ['Guide me through grounding', 'Tell me about support options']),
    ocd: C(
      ['Unwanted thoughts that keep coming back can be very distressing.', 'It sounds exhausting to feel you have to keep checking or repeating things.'],
      ['Having strange or unwanted thoughts is much more common than people think, and having a thought does not mean you want it or will act on it.'],
      ['Try naming it: "this is an intrusive thought" and let it pass without arguing with it or trying to push it away.', 'If you notice a checking or washing urge, try delaying it by five minutes and see what happens to the urge.', 'If this takes up a lot of your day, a clinician can help. Effective treatments exist.'],
      ['How much of your day do these thoughts or habits take up?', 'Is there something you feel you must do to stop the thought or the worry?', 'Have you spoken to anyone about this?'],
      'worry_time', ['Tell me about support options', 'Take the wellbeing check']),
    perfectionism: C(
      ['It sounds like you hold yourself to a very high standard.', 'Fear of failing can be a heavy thing to carry every day.'],
      ['Wanting to do well is good. It becomes a problem when nothing ever feels like enough.'],
      ['Try setting a "good enough" target for one task this week and stop when you reach it.', 'Notice what you would say to a friend who made the same mistake, and try saying that to yourself.', 'Mistakes are usually where we learn most. Write down one thing a recent mistake taught you.'],
      ['Where do you notice this most: studies, work, how you look, or relationships?', 'What do you fear would happen if you did something only "good enough"?'],
      'self_compassion', ['Help me be kinder to myself', 'Give me one small thing to do']),
    psychosis: C(
      ['Thank you for telling me this. Experiences like that can be frightening and confusing.', 'I am glad you said it, because this is something worth getting checked.'],
      ['Hearing or seeing things others do not, or feeling strongly watched, can happen with stress, lack of sleep, substances or a health condition. It is not a sign of weakness, and it can be treated.'],
      ['Please see a doctor, clinic or counsellor soon, ideally with someone you trust. Early assessment makes a real difference. If you feel unsafe or you are being told to harm yourself or others, go to the nearest emergency department or call 999 or 112.', 'In the meantime, try to keep regular sleep and avoid alcohol and other drugs, which can make these experiences stronger.'],
      ['Is there someone you trust who can go with you to a clinic or hospital?', 'How long have you been noticing this?'],
      undefined, ['Show me contacts', 'Take the wellbeing check']),
    mania: C(
      ['Having a lot of energy and needing very little sleep for days can feel great and also be a sign worth checking.', 'Thank you for describing that. It is worth taking seriously.'],
      ['Periods of very high energy, racing thoughts and little sleep can be part of a health condition that responds well to treatment.'],
      ['Please talk to a doctor or clinic soon about this, and mention how many days you have slept very little. Avoid alcohol and other substances, and try to protect your sleep.', 'Hold off on big financial or life decisions until you have spoken to a professional.'],
      ['Is there someone who has noticed this change in you?', 'How many nights has it been since you slept properly?'],
      undefined, ['Show me contacts', 'Take the wellbeing check']),
    eating: C(
      ['Thank you for trusting me with this. It can be hard to talk about food and your body.', 'What you describe sounds painful, and you deserve support with it.'],
      ['Difficult relationships with food are common and treatable, and they are never a matter of willpower or vanity.'],
      ['The most helpful next step is to speak to a doctor or counsellor who understands eating concerns. You can start by saying "I am having a hard time with eating" without needing to share details.', 'If you feel physically unwell, dizzy, faint or have chest pain, please get medical care promptly.'],
      ['Is there someone you trust who could come with you to a clinic or counselling visit?', 'How long have things with food felt like this?'],
      undefined, ['Show me contacts', 'Take the wellbeing check']),
    body_image: C(
      ['It hurts to feel unhappy with how you look.', 'Being so critical of your body can take up a lot of headspace.'],
      ['Many people struggle with this, especially with social media showing edited images.'],
      ['Try noticing what your body lets you do (walk, laugh, study) rather than only how it looks.', 'Consider muting accounts that leave you feeling worse about yourself.', 'Notice the words you use about your body and try them on a friend: you would probably not say them.'],
      ['When do you feel worst about your appearance?', 'Is there something particular, or a comment, that started it?'],
      'self_compassion', ['Help me be kinder to myself']),
    identity: C(
      ['Thank you for sharing something so personal. You deserve respect and safety.', 'Figuring out who you are can be both important and hard, especially when you worry about how others will react.'],
      ['Sexual orientation and gender identity are not mental illnesses. Feeling stress about acceptance is understandable.'],
      ['You decide who to tell and when. Choose carefully, and think about people who have shown they are kind and trustworthy.', 'A counsellor is bound by confidentiality and can offer a judgement-free space to think things through.', 'If you ever feel unsafe, it is important to reach someone you trust or emergency services.'],
      ['Is there anyone you feel safe talking to about this?', 'What is the hardest part of this right now?'],
      'reach_out', ['Tell me about support options', 'I just need to vent']),
    gambling: C(
      ['Thank you for being honest about betting. Many people find it hard to stop once they are chasing a loss.', 'It sounds like betting is causing you stress.'],
      ['Betting is designed to keep you playing, and it is not a lack of intelligence or willpower.'],
      ['Try a 24-hour pause before any bet, and delete betting apps from your phone or block betting sites. Many operators also offer self-exclusion.', 'Tell one trusted person how much you have lost so you do not carry it alone, and avoid borrowing to cover losses.', 'Write down how much you have spent in the last month. Seeing the number is often a turning point.'],
      ['How much of your money or time has gone to betting recently?', 'Have you tried to cut back and found it hard?', 'Is anyone else aware of how much it is affecting you?'],
      'urge_surf', ['Help me with an urge', 'Take the wellbeing check']),
    screen_use: C(
      ['Many people find it hard to put their phone or games down, and it often hides stress or tiredness.', 'Thank you for noticing the pattern. That is the first step.'],
      ['These apps and games are built to be hard to leave, so this is not a personal failing.'],
      ['Try keeping the phone out of the bedroom, turning off non-essential notifications, and setting one phone-free hour each day.', 'Ask yourself what you reach for the phone to escape, because that is often the real issue.', 'If porn or gaming is causing shame or affecting your life, a counsellor can help without judgement.'],
      ['When do you reach for your phone or game most?', 'What do you feel just before you start?', 'How is it affecting sleep, studies or relationships?'],
      'urge_surf', ['Help me with an urge', 'Help me plan today']),
    postpartum: C(
      ['Pregnancy, birth and caring for a baby can bring huge changes, and feelings can be very mixed.', 'Thank you for sharing this. It is a lot to carry.'],
      ['Feeling low, anxious or overwhelmed after having a baby is common, and it is treatable. It is not a sign you are a bad parent.'],
      ['Tell a nurse, doctor or someone you trust how you feel, as mood problems after birth are common and help is available.', 'Accept practical help where you can, and rest whenever the baby sleeps.', 'If you ever have thoughts of harming yourself or your baby, go to the nearest emergency department or call 999 or 112 straight away.'],
      ['How have you been sleeping and eating since the birth or the pregnancy loss?', 'Do you have support at home?'],
      undefined, ['Show me contacts', 'Take the wellbeing check']),
    chronic_illness: C(
      ['Living with an illness or a new diagnosis can be a lot to take in.', 'It makes sense to feel worried, angry or sad about this.'],
      ['Many people feel stress, grief or fear after a diagnosis, and support for your feelings matters as much as the medical care.'],
      ['Keep taking any treatment your clinic has given you and tell your clinician if side effects or low mood make it hard.', 'Write down your questions before appointments so you leave feeling clear.', 'Support groups and peer supporters at your clinic can make you feel less alone.'],
      ['How have you been coping since the diagnosis?', 'Do you have a clinic or person you trust to talk about it?'],
      'brain_dump', ['Tell me about support options']),
    spiritual: C(
      ['Faith, guilt and shame can weigh heavily, and I respect how important this is to you.', 'It sounds like you are carrying some heavy feelings about this.'],
      ['Guilt and shame are painful but very human, and many people find relief in talking with someone they trust.'],
      ['Speaking with a trusted faith leader can be a comfort. A counsellor can also help with guilt and shame, and the two often work well together.', 'Try writing down what you feel guilty about, then separate what was in your control from what was not.'],
      ['Is there someone in your faith community you feel comfortable talking to?', 'What feels heaviest about this right now?'],
      'self_compassion', ['Help me be kinder to myself']),
    helping_friend: C(
      ['It is caring of you to look out for your friend.', 'It can be stressful to worry about someone you care about.'],
      ['You do not have to fix it. Listening and staying connected already help a lot.'],
      ['If you are worried they may harm themselves, ask directly. Asking does not plant the idea. Stay with them, and if they are in immediate danger call 999 or 112 or take them to the nearest emergency department.', 'Find a quiet moment, say what you have noticed, and ask how they are doing. Listen more than you advise.', 'Encourage them to see a counsellor or clinic, offer to go along, and look after yourself too.'],
      ['What have you noticed about your friend that worries you?', 'Is your friend safe right now?'],
      'friend_checkin', ['Help me talk to my friend', 'Show me contacts']),
  },
  sw: {
    social_anxiety: C(
      ['Kuhisi wasiwasi mbele ya watu au unapoongea kunaweza kuchosha sana.', 'Kuogopa kuhukumiwa ni jambo la kawaida na kunaweza kufanya hata darasa kuwa gumu.'],
      ['Watu wengi huhisi hivi, hata wale wanaoonekana kujiamini.'],
      ['Anza na hatua ndogo sana, kama kusema sentensi moja kwenye kikundi au kumsalimia mtu mmoja, kisha uongeze hatua kidogo kidogo.', 'Kabla ya mada, punguza kasi ya kupumua (vuta 4, toa 6) na ufanyie mazoezi sentensi mbili za mwanzo kwa sauti.'],
      ['Ni hali gani inakufanya uwe na wasiwasi zaidi: kuongea darasani, kukutana na watu wapya, au kutazamwa?', 'Unaogopa nini kitatokea nyakati hizo?'],
      'muscle_relax', ['Nisaidie kupumzika', 'Niongoze kupumua']),
    trauma: C(
      ['Pole kwa uliyopitia. Ni kawaida bado yanakuathiri.', 'Kukumbuka jambo la kutisha mara kwa mara kunaweza kuchosha.'],
      ['Hisia hizi ni za kawaida baada ya matukio ya kutisha. Ni akili na mwili vikijaribu kukabiliana, si udhaifu.'],
      ['Kumbukumbu zikija, jaribu kutuliza akili: taja vitu 5 unavyoona, 4 unavyoweza kugusa, 3 unavyosikia. Hukumbusha mwili wako kuwa uko salama sasa.', 'Huhitaji kueleza kila undani. Kuzungumza na mshauri aliyefunzwa kwa kasi yako mara nyingi husaidia zaidi.'],
      ['Je, ungependa kuniambia kidogo jinsi yanavyokuathiri kila siku?', 'Una mtu unayejihisi salama naye?'],
      'grounding', ['Niongoze kutuliza akili', 'Nionyeshe nambari za msaada']),
    ocd: C(
      ['Mawazo yasiyotakiwa yanayorudi mara kwa mara yanaweza kusumbua sana.'],
      ['Kuwa na mawazo ya ajabu ni kawaida kuliko watu wanavyofikiri, na kuwa na wazo hakumaanishi unalitaka au utalifanya.'],
      ['Jaribu kuliita jina: "hili ni wazo lisilotakiwa" na ulipite bila kubishana nalo.', 'Ukihisi hamu ya kuangalia au kunawa tena, jaribu kuchelewesha kwa dakika tano.'],
      ['Mawazo au tabia hizi huchukua sehemu kubwa kiasi gani ya siku yako?'],
      'worry_time', ['Nionyeshe nambari za msaada']),
    perfectionism: C(
      ['Inaonekana unajiwekea viwango vya juu sana.'],
      ['Kutaka kufanya vizuri ni vizuri. Inakuwa tatizo pale hakuna kinachotosha kamwe.'],
      ['Jaribu kuweka lengo la "linatosha" kwa kazi moja wiki hii na usimame ukilifikia.', 'Fikiria ungemwambia nini rafiki aliyefanya kosa kama lako, kisha ujiambie hivyo.'],
      ['Unaona hili zaidi wapi: masomo, kazi, mwonekano, au mahusiano?'],
      'self_compassion', ['Nisaidie kujipenda zaidi']),
    psychosis: C(
      ['Asante kwa kuniambia. Uzoefu kama huo unaweza kutisha na kuchanganya.'],
      ['Kusikia au kuona vitu ambavyo wengine hawaoni kunaweza kutokea kwa msongo, kukosa usingizi, dawa au tatizo la kiafya. Si udhaifu, na linaweza kutibiwa.'],
      ['Tafadhali muone daktari, kliniki au mshauri hivi karibuni, ikiwezekana na mtu unayemwamini. Ukihisi hauko salama au unaambiwa ujidhuru, nenda hospitali ya karibu au piga 999 au 112.'],
      ['Kuna mtu unayemwamini anayeweza kuambatana nawe kliniki au hospitali?'],
      undefined, ['Nionyeshe nambari za msaada']),
    mania: C(
      ['Kuwa na nguvu nyingi na kulala kidogo kwa siku kadhaa kunaweza kuhisiwa vizuri lakini ni dalili inayostahili kuchunguzwa.'],
      ['Kipindi cha nguvu nyingi, mawazo ya kasi na usingizi mdogo kinaweza kuwa sehemu ya tatizo la kiafya linalotibika.'],
      ['Tafadhali ongea na daktari hivi karibuni na umwambie ni siku ngapi umelala kidogo. Epuka pombe na dawa nyingine, na uahirishe maamuzi makubwa ya fedha hadi uongee na mtaalamu.'],
      ['Kuna mtu aliyeona mabadiliko haya kwako?'],
      undefined, ['Nionyeshe nambari za msaada']),
    eating: C(
      ['Asante kwa kuniamini na haya. Si rahisi kuzungumzia chakula na mwili.'],
      ['Matatizo ya ulaji ni ya kawaida na yanatibika, na si suala la nguvu ya nia wala majivuno.'],
      ['Hatua bora ni kuongea na daktari au mshauri anayeelewa matatizo ya ulaji. Unaweza kuanza kwa kusema "Nina shida na ulaji" bila kueleza undani.', 'Ukihisi mgonjwa kimwili, kizunguzungu, kuzimia au maumivu ya kifua, tafadhali pata huduma ya afya haraka.'],
      ['Kuna mtu unayemwamini anayeweza kuambatana nawe kliniki?'],
      undefined, ['Nionyeshe nambari za msaada']),
    body_image: C(
      ['Inauma kutoridhika na mwonekano wako.'],
      ['Watu wengi hupambana na hili, hasa mitandao ya kijamii inapoonyesha picha zilizohaririwa.'],
      ['Jaribu kuangalia mwili wako unakuwezesha kufanya nini (kutembea, kucheka, kusoma) badala ya mwonekano tu.', 'Fikiria kunyamazisha akaunti zinazokufanya ujisikie vibaya.'],
      ['Unajihisi vibaya zaidi lini kuhusu mwonekano wako?'],
      'self_compassion', ['Nisaidie kujipenda zaidi']),
    identity: C(
      ['Asante kwa kushiriki jambo la kibinafsi hivyo. Unastahili heshima na usalama.'],
      ['Mwelekeo wa kimapenzi na utambulisho wa kijinsia si magonjwa ya akili. Msongo kuhusu kukubalika unaeleweka.'],
      ['Wewe ndiye unayeamua umwambie nani na lini. Chagua kwa makini watu waliothibitisha kuwa wema na wa kuaminika.', 'Mshauri anafungwa na usiri na anaweza kutoa nafasi isiyo na hukumu ya kufikiri.'],
      ['Kuna mtu unayejihisi salama kuzungumza naye kuhusu hili?'],
      'reach_out', ['Nionyeshe nambari za msaada']),
    gambling: C(
      ['Asante kwa uaminifu kuhusu kubeti. Wengi hupata ugumu kuacha wanapojaribu kurudisha hasara.'],
      ['Kubeti kumeundwa ili ukae ukicheza, na si ukosefu wa akili au nguvu ya nia.'],
      ['Jaribu kusubiri saa 24 kabla ya kubeti, futa programu za kubeti kwenye simu au zuia tovuti hizo.', 'Mwambie mtu mmoja unayemwamini kiasi ulichopoteza ili usibebe peke yako, na epuka kukopa kufidia hasara.'],
      ['Ni kiasi gani cha pesa au muda kimeenda kwenye kubeti hivi karibuni?', 'Umewahi kujaribu kupunguza na ukaona ni vigumu?'],
      'urge_surf', ['Nisaidie kuvuka hamu']),
    screen_use: C(
      ['Wengi hupata ugumu kuacha simu au michezo, na mara nyingi huficha msongo au uchovu.'],
      ['Programu na michezo hii imeundwa kuwa ngumu kuacha, kwa hiyo si udhaifu wako.'],
      ['Jaribu kuweka simu nje ya chumba cha kulala, kuzima arifa zisizo muhimu, na kuwa na saa moja kila siku bila simu.', 'Jiulize unakimbilia simu ili kuepuka nini, kwa sababu mara nyingi hilo ndilo tatizo halisi.'],
      ['Ni lini unakimbilia simu au mchezo zaidi?', 'Unahisi nini kabla ya kuanza?'],
      'urge_surf', ['Nisaidie kupanga leo']),
    postpartum: C(
      ['Mimba, kujifungua na kumtunza mtoto huleta mabadiliko makubwa, na hisia zinaweza kuchanganyika.'],
      ['Kuhisi huzuni, wasiwasi au kulemewa baada ya kupata mtoto ni kawaida na kunatibika. Haimaanishi wewe ni mzazi mbaya.'],
      ['Mwambie muuguzi, daktari au mtu unayemwamini jinsi unavyohisi, kwa kuwa msaada upo.', 'Ukipata mawazo ya kujidhuru wewe au mtoto, nenda hospitali ya karibu au piga 999 au 112 mara moja.'],
      ['Una msaada nyumbani?'],
      undefined, ['Nionyeshe nambari za msaada']),
    chronic_illness: C(
      ['Kuishi na ugonjwa au utambuzi mpya kunaweza kuwa mzigo mkubwa.'],
      ['Ni kawaida kuhisi wasiwasi, hasira au huzuni. Msaada kwa hisia zako ni muhimu kama huduma ya matibabu.'],
      ['Endelea na matibabu uliyopewa na umwambie mhudumu wako wa afya kama madhara au huzuni vinakuzuia.', 'Andika maswali yako kabla ya kuonana na daktari.'],
      ['Umekuwa ukijisimamia vipi tangu utambuzi?'],
      'brain_dump', ['Nionyeshe nambari za msaada']),
    spiritual: C(
      ['Imani, hatia na aibu vinaweza kuwa mzigo, na naheshimu umuhimu wake kwako.'],
      ['Hatia na aibu zinauma lakini ni za kibinadamu, na wengi hupata nafuu kwa kuzungumza na mtu wanayemwamini.'],
      ['Kuongea na kiongozi wa imani unayemwamini kunaweza kufariji. Mshauri pia anaweza kusaidia na hatia na aibu, na vyote vinaweza kwenda pamoja.'],
      ['Kuna mtu katika jamii yako ya imani unayejihisi huru kuzungumza naye?'],
      'self_compassion', ['Nisaidie kujipenda zaidi']),
    helping_friend: C(
      ['Ni jambo la kujali kumtazama rafiki yako.'],
      ['Huhitaji kumrekebisha. Kumsikiliza na kuendelea kuwa karibu tayari kunasaidia sana.'],
      ['Ukiogopa anaweza kujidhuru, muulize moja kwa moja. Kuuliza hakumpandikizii wazo. Kaa naye, na akiwa hatarini sasa piga 999 au 112 au mpeleke hospitali ya karibu.', 'Tafuta wakati tulivu, sema ulichoona na uulize anaendeleaje. Sikiliza zaidi kuliko kushauri.'],
      ['Umeona nini kwa rafiki yako kinachokuhofisha?', 'Rafiki yako yuko salama sasa hivi?'],
      'friend_checkin', ['Nionyeshe nambari za msaada']),
  },
};

export const PACK_EXERCISES: Record<'en' | 'sw', Record<string, Exercise>> = {
  en: {
    muscle_relax: { title: 'Muscle relaxation (3 minutes)', lines: ['Sit comfortably. Breathe in and tighten your fists for 5 seconds.', 'Breathe out and let your hands go loose. Notice the difference.', 'Repeat with your shoulders, then your face, then your legs.', 'Finish with three slow breaths.'] },
    self_compassion: { title: 'A kinder voice', lines: ['Think of something you are being hard on yourself about.', 'Imagine a friend told you the same thing. Write what you would say to them.', 'Now read it back as if it were meant for you.', 'Add one gentle sentence you can repeat today.'] },
    friend_checkin: { title: 'Talking to your friend', lines: ['Choose a private, calm moment.', 'You could say: "I have noticed you seem to be having a hard time and I care about you. I am here to listen."', 'Listen without rushing to fix. Ask what would help.', 'If you are worried about their safety, ask directly and stay with them. Call 999 or 112 if they are in immediate danger.'] },
  },
  sw: {
    muscle_relax: { title: 'Kulegeza misuli (dakika 3)', lines: ['Kaa vizuri. Vuta pumzi na kaza ngumi zako kwa sekunde 5.', 'Toa pumzi na ulegeze mikono. Angalia tofauti.', 'Rudia na mabega, kisha uso, kisha miguu.', 'Maliza kwa pumzi tatu polepole.'] },
    self_compassion: { title: 'Sauti ya upole', lines: ['Fikiria jambo unalojilaumu nalo.', 'Fikiria rafiki amekwambia hilo hilo. Andika ungemwambia nini.', 'Sasa lisome kana kwamba ni kwa ajili yako.', 'Ongeza sentensi moja ya upole unayoweza kurudia leo.'] },
    friend_checkin: { title: 'Kuongea na rafiki yako', lines: ['Chagua wakati wa faragha na utulivu.', 'Unaweza kusema: "Nimeona unapitia wakati mgumu na ninakujali. Niko hapa kukusikiliza."', 'Sikiliza bila haraka ya kurekebisha. Uliza ni nini kingesaidia.', 'Ukihofia usalama wake, muulize moja kwa moja na ukae naye. Piga 999 au 112 akiwa hatarini sasa.'] },
  },
};

const F = (id: string, question: string, answer: string, keywords: string[]): FAQEntry => ({ id, question, answer, keywords });

export const PACK_FAQ: FAQEntry[] = [
  F('faq-what-depression', 'What is depression?', 'Depression is more than feeling sad. It usually means low mood or loss of interest lasting two weeks or more, often with changes in sleep, energy, appetite or concentration, and it affects daily life. It is common and treatable. Only a clinician can diagnose it; this app cannot.', ['depression', 'depressed', 'what is depression', 'clinical depression']),
  F('faq-what-anxiety', 'What is anxiety, and when is it a problem?', 'Anxiety is the body’s alarm system. Everyone worries sometimes. It becomes a problem when worry is hard to control, lasts weeks or months, or gets in the way of study, work, sleep or relationships. Anxiety is common and treatable.', ['anxiety', 'anxiety disorder', 'normal worry', 'generalised anxiety']),
  F('faq-panic-attack', 'What is a panic attack?', 'A panic attack is a sudden wave of intense fear with a racing heart, fast breathing, shaking or chest tightness. It usually peaks within minutes and passes. It feels frightening but is not dangerous in itself. If you have new or severe chest pain, or you are unsure, get checked by a clinician.', ['panic attack', 'panic', 'panic attacks', 'racing heart']),
  F('faq-when-counsellor', 'How do I know if I need to see a counsellor?', 'Consider seeing a counsellor if feelings last more than about two weeks, affect your study, work or relationships, you are relying on alcohol or drugs to cope, or you just want support. You do not need to wait until things are unmanageable. If you have thoughts of ending your life, please seek help today.', ['need a counsellor', 'see a counsellor', 'need help', 'should i get help', 'therapy', 'when to seek help']),
  F('faq-counselling-what', 'What happens in counselling?', 'Counselling is a private, confidential conversation with a trained person who listens without judging and helps you understand what is happening and plan next steps. You choose what to share. Confidentiality usually has limits only when someone’s safety is at serious risk.', ['counselling', 'counseling', 'therapy session', 'what happens in counselling', 'therapist']),
  F('faq-professionals', 'What is the difference between a counsellor, psychologist and psychiatrist?', 'Counsellors and psychologists offer talking therapies. A psychiatrist is a medical doctor who can diagnose conditions and prescribe medication. A clinician or your clinic can guide you on who to see first.', ['psychiatrist', 'psychologist', 'difference between counsellor', 'who should i see']),
  F('faq-exam-stress', 'Is it normal to feel stressed during exams?', 'Yes. Some stress before exams is common and can even sharpen focus. It becomes a concern when it stops you sleeping or studying, or you feel overwhelmed most days.', ['exam stress', 'normal to feel stressed', 'exams stress', 'student stress']),
  F('faq-trauma-ptsd', 'What is trauma or PTSD?', 'After a very frightening event, some people keep reliving it through memories or nightmares, feel on guard, or avoid reminders. This is common at first. If it continues for more than a few weeks and affects daily life, a professional can help, and effective treatments exist.', ['ptsd', 'trauma', 'post traumatic', 'flashbacks']),
  F('faq-burnout', 'What is burnout?', 'Burnout is a state of deep exhaustion from long-term stress, often with feeling detached or unable to cope. Rest, boundaries, support and sometimes changing the workload help. If it comes with low mood that does not lift, speak to a professional.', ['burnout', 'burnt out', 'burned out', 'exhaustion']),
  F('faq-ocd', 'What is OCD?', 'Obsessive-compulsive disorder involves unwanted repeating thoughts (obsessions) and actions or rituals done to relieve them (compulsions), taking a lot of time and causing distress. It is treatable with the right support.', ['ocd', 'obsessive compulsive', 'intrusive thoughts', 'compulsions']),
  F('faq-bipolar', 'What is bipolar disorder or mania?', 'Bipolar disorder involves periods of unusually high energy, little need for sleep and racing thoughts (mania), often alternating with low periods. It needs a clinician’s assessment and responds well to treatment.', ['bipolar', 'mania', 'manic', 'mood swings']),
  F('faq-psychosis', 'What is psychosis?', 'Psychosis means losing touch with what others experience, such as hearing voices or having strong suspicions that people are against you. It can be triggered by stress, lack of sleep, substances or a health condition. It is a medical condition, not a weakness or a curse, and early treatment helps.', ['psychosis', 'hearing voices', 'paranoia', 'schizophrenia']),
  F('faq-eating', 'What are eating disorders?', 'Eating disorders involve harmful patterns with food and body image, such as restricting, bingeing or purging. They are health conditions, not choices, and recovery is possible with professional support.', ['eating disorder', 'anorexia', 'bulimia', 'binge eating']),
  F('faq-sleep-hours', 'How much sleep do I need?', 'Most adults need about 7 to 9 hours, and teenagers a little more. A regular wake-up time, daylight in the morning and a screen-free wind-down help. If poor sleep continues for weeks, speak to a clinician.', ['how much sleep', 'hours of sleep', 'sleep needed', 'enough sleep']),
  F('faq-substances-harm', 'Is bhang, miraa or alcohol harmful for mental health?', 'Regular use can affect sleep, mood, memory and motivation, and can make anxiety or low mood worse for some people. If you want to cut down, confidential support is available. If you drink heavily every day, do not stop suddenly without medical advice.', ['bhang harmful', 'miraa harmful', 'alcohol and mental health', 'weed anxiety', 'substances and mood']),
  F('faq-medication', 'Does medication help mental health conditions?', 'For some conditions, medication prescribed by a doctor helps, often together with counselling. Never start, change or stop prescribed medication without speaking to the prescriber.', ['medication', 'antidepressants', 'tablets', 'drugs for depression', 'pills']),
  F('faq-stigma', 'Are mental health problems a sign of weakness or caused by a curse?', 'No. Mental health conditions are health conditions with many causes, including stress, life events, biology and substance use. They are not a personal failure. Faith and community support can be part of recovery alongside medical and counselling care.', ['curse', 'witchcraft', 'weakness', 'stigma', 'mental illness cause']),
  F('faq-help-friend', 'How can I help a friend who is struggling?', 'Listen without judging, say what you have noticed, and ask how they are. If you worry about suicide, ask directly. Asking does not plant the idea. Stay with them, encourage professional help, and call 999 or 112 if they are in immediate danger. Look after yourself too.', ['help a friend', 'friend struggling', 'friend depressed', 'support someone', 'how to help']),
  F('faq-grief-time', 'How long does grief last?', 'There is no set timeline. Grief comes in waves and changes over time. If it stays overwhelming for many months or you cannot function, a counsellor can support you.', ['grief', 'how long grief', 'bereavement', 'mourning']),
  F('faq-not-therapy', 'Can this app replace therapy?', 'No. This is an automated tool that can listen, offer practical ideas and point you to real support. It cannot diagnose or treat, and it is not monitored for emergencies.', ['replace therapy', 'instead of a counsellor', 'is this a doctor', 'professional help']),
  F('faq-gambling', 'How do I know if betting is a problem?', 'Signs include betting more than you planned, chasing losses, borrowing to bet, hiding it, or feeling anxious or irritable when you cannot. If you notice these, it helps to talk to a counsellor, delete betting apps and tell someone you trust.', ['gambling problem', 'betting addiction', 'sports betting', 'betting']),
  F('faq-orientation', 'Is being gay, lesbian, bisexual or transgender a mental illness?', 'No. Sexual orientation and gender identity are not mental illnesses. Stress can come from fear of rejection, and a confidential counsellor can offer a safe space. Choose carefully who you tell, and seek help if you feel unsafe.', ['lgbt', 'gay', 'sexuality mental illness', 'transgender', 'sexual orientation']),
  F('faq-social-anxiety', 'What is social anxiety?', 'Social anxiety is an intense fear of being judged or embarrassed in social situations, such as speaking in class or meeting new people. It is common and responds well to gradual practice and, where needed, professional support.', ['social anxiety', 'shyness', 'afraid of people', 'public speaking fear']),
  F('faq-sw-depression', 'Msongo wa mawazo au huzuni kubwa ni nini?', 'Huzuni kubwa (depression) ni zaidi ya kuhisi huzuni. Kwa kawaida ni hali ya huzuni au kupoteza hamu kwa wiki mbili au zaidi, mara nyingi pamoja na mabadiliko ya usingizi, nguvu, hamu ya kula au umakini, na huathiri maisha ya kila siku. Ni ya kawaida na inatibika. Daktari au mshauri ndiye anayeweza kuipima.', ['huzuni', 'msongo', 'depression', 'huzuni kubwa', 'msongo wa mawazo']),
  F('faq-sw-anxiety', 'Wasiwasi ni nini na ni lini unakuwa tatizo?', 'Kila mtu huwa na wasiwasi wakati mwingine. Unakuwa tatizo pale unapokuwa mgumu kudhibiti, unadumu wiki au miezi, au unaingilia masomo, kazi, usingizi au mahusiano. Wasiwasi ni wa kawaida na unatibika.', ['wasiwasi', 'hofu', 'wasiwasi ni nini']),
  F('faq-sw-panic', 'Hofu kali ya ghafla (panic attack) ni nini?', 'Ni wimbi la ghafla la hofu kali pamoja na moyo kwenda mbio, kupumua haraka, kutetemeka au kifua kubana. Kwa kawaida hufika kilele ndani ya dakika chache kisha hupita. Inaogopesha lakini si hatari yenyewe. Ukipata maumivu makali au mapya ya kifua, muone daktari.', ['hofu kali', 'panic', 'moyo unapiga', 'ghafla']),
  F('faq-sw-counsellor', 'Nitajuaje kama ninahitaji kumwona mshauri?', 'Fikiria kumwona mshauri kama hisia zinadumu zaidi ya wiki mbili, zinaathiri masomo, kazi au mahusiano, unategemea pombe au dawa kukabiliana, au unataka msaada tu. Huhitaji kusubiri mambo yawe magumu sana. Ukiwa na mawazo ya kuyakatisha maisha, tafadhali tafuta msaada leo.', ['mshauri', 'ushauri nasaha', 'nahitaji msaada', 'naomba msaada']),
  F('faq-sw-stigma', 'Je, matatizo ya akili ni udhaifu au laana?', 'Hapana. Matatizo ya akili ni hali za kiafya zenye sababu nyingi, zikiwemo msongo, matukio ya maisha, kibaiolojia na matumizi ya dawa. Si kushindwa binafsi. Imani na msaada wa jamii vinaweza kuwa sehemu ya kupona pamoja na huduma za afya na ushauri.', ['laana', 'uchawi', 'udhaifu', 'ugonjwa wa akili', 'unyanyapaa']),
  F('faq-sw-friend', 'Nawezaje kumsaidia rafiki anayehangaika?', 'Msikilize bila kuhukumu, mwambie ulichoona, na umuulize anaendeleaje. Ukihofia anaweza kujiua, muulize moja kwa moja. Kuuliza hakumpandikizii wazo. Kaa naye, mhimize atafute msaada wa kitaalamu, na upige 999 au 112 akiwa hatarini sasa. Jitunze pia.', ['rafiki', 'kumsaidia rafiki', 'rafiki ana huzuni', 'nimsaidieje']),
  F('faq-sw-sleep', 'Ninahitaji kulala saa ngapi?', 'Watu wazima wengi wanahitaji saa 7 hadi 9, na vijana kidogo zaidi. Kuamka saa ileile kila siku, mwanga wa asubuhi na kuepuka skrini kabla ya kulala kunasaidia. Ukikosa usingizi kwa wiki kadhaa, muone mhudumu wa afya.', ['usingizi', 'kulala', 'saa za kulala']),
];

export function mergeById<T extends { id: string }>(primary: T[], extra: T[]): T[] {
  const seen = new Set(primary.map((x) => x.id));
  return [...primary, ...extra.filter((x) => !seen.has(x.id))];
}
