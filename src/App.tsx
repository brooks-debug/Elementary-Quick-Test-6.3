import React, { useState } from 'react';

// ==========================================
// 🎓 TEACHER SETTINGS
// ==========================================
const TEST_LEVEL = 'Elementary';
const TEST_UNIT = '6';

const GOOGLE_WEBHOOK_URL = 'https://script.google.com/macros/s/AKfycbwcWwsVVKGA8m8yRP8HKfVFTjMRwl65Q0864wD0ViGKmxosQUT0iyPHMTnsbQO_hohg/exec';

// ==========================================

interface IconProps { className?: string; }
const IconBookOpen = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>;

const IconCheckCircle = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>;

const IconXCircle = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>;

const IconRotateCcw = ({ className }: IconProps) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>;

interface Question { id: string; text: string[]; options: string[]; correct: number; explanation: string; }
interface Section { id: string; title: string; instructions: string; questions: Question[]; }

const testData: { sections: Section[] } = {
  sections: [
    {
      id: 'grammar',
      title: 'GRAMMAR',
      instructions: 'Tick (✓) A, B, or C to complete the sentences.',
      questions: [
        { id: 'g1', text: ['1. Let’s go. The taxi driver’s waiting for _____.'], options: ['us', 'we', 'our'], correct: 0, explanation: '"Us" is the object pronoun needed after the preposition "for". "We" is a subject pronoun, and "our" is a possessive adjective.' },
        { id: 'g2', text: ['2. Hassan is in his room. He _____ his homework.'], options: ['is doing', 'does doing', 'does'], correct: 0, explanation: '"Is doing" forms the present continuous tense, which is needed to describe an action happening right now. "Does" describes a general habit.' },
        { id: 'g3', text: ['3. My sister hates _____ to the dentist.'], options: ['going', 'be', 'goes'], correct: 0, explanation: 'Verbs of preference like "hate", "love", and "like" are usually followed by a gerund ("going").' },
        { id: 'g4', text: ['4. Oskar loves Mina, but she doesn’t love _____.'], options: ['her', 'he', 'him'], correct: 2, explanation: '"Him" is the correct object pronoun to replace "Oskar". "He" is a subject pronoun, and "her" would refer to Mina.' },
        { id: 'g5', text: ['5. A What do you think of his new song?', 'B I like _____.'], options: ['this', 'them', 'it'], correct: 2, explanation: '"It" is the correct singular object pronoun to replace "his new song". "Them" would be used for plural songs.' },
        { id: 'g6', text: ['6. The neighbours are very quiet. I can’t hear _____.'], options: ['they', 'them', 'their'], correct: 1, explanation: '"Them" is the correct object pronoun to replace the plural noun "neighbours". "They" is a subject pronoun.' },
        { id: 'g7', text: ['7. Where _____ Celine Dion from?'], options: ['is', 'does', 'comes'], correct: 0, explanation: '"Is" pairs correctly with the preposition "from" to ask about origin. If using "does", the question would need to be "Where does Celine Dion come from?".' },
        { id: 'g8', text: ['8. I don’t mind _____ the housework.'], options: ['doing', 'do', 'to do'], correct: 0, explanation: 'The phrase "don\'t mind" must be followed by a gerund ("doing"). It cannot take the base verb or infinitive.' },
        { id: 'g9', text: ['9. _____ snowing?'], options: ['Is it', 'Does it', 'It'], correct: 0, explanation: '"Is it" is the correct auxiliary and subject inversion to form a present continuous question.' },
        { id: 'g10', text: ['10. What time _____ your brother normally finish work?'], options: ['do', 'does', 'is'], correct: 1, explanation: '"Does" is the correct auxiliary for a present simple question with the singular third-person subject "your brother".' },
        { id: 'g11', text: ['11. We’re going to bed. We _____ very tired.'], options: ['be', 'do', 'are'], correct: 2, explanation: '"Are" is the correct form of the verb "to be" to pair with the plural subject pronoun "We".' },
        { id: 'g12', text: ['12. George loves _____ to the cinema.'], options: ['go', 'watch', 'going'], correct: 2, explanation: 'Verbs of strong preference like "love" are followed by the gerund ("going") when describing general activities.' },
        { id: 'g13', text: ['13. A Do you like dancing?', 'B _____.'], options: ['Yes, I like', 'Yes, I love it', 'Yes, I do like'], correct: 1, explanation: '"Yes, I love it" is a natural, conversational response that answers the question and provides an object ("it") for the verb. "Yes, I like" is grammatically incomplete without an object.' },
        { id: 'g14', text: ['14. _____ in a band?'], options: ['Do you play', 'Play you', 'Are you play'], correct: 0, explanation: '"Do you play" uses the correct present simple question format: auxiliary verb + subject + base verb.' },
        { id: 'g15', text: ['15. Roberta hates _____ with her sister.'], options: ['shop', 'shoping', 'shopping'], correct: 2, explanation: '"Shopping" is the correct gerund form following "hates". Short verbs ending in consonant-vowel-consonant double the final letter before adding "-ing".' },
        { id: 'g16', text: ['16. I don’t like _____ alone.'], options: ['live', 'liveing', 'living'], correct: 2, explanation: '"Living" is the correct gerund form following "like". Verbs ending in "e" drop the "e" before adding "-ing".' },
        { id: 'g17', text: ['17. I don’t like _____. I think he’s a terrible actor.'], options: ['her', 'him', 'them'], correct: 1, explanation: '"Him" is the correct object pronoun because the next sentence clarifies the speaker is talking about a male ("he\'s a terrible actor").' },
        { id: 'g18', text: ['18. A Do you want a sandwich?', 'B No, thanks. I _____ hungry.'], options: ['don’t be', 'don’t', '’m not'], correct: 2, explanation: '"\'m not" is the correct negative form of the verb "to be", which is used with the adjective "hungry".' },
        { id: 'g19', text: ['19. Which TV programmes _____ watch?'], options: ['you', 'are you', 'do you'], correct: 2, explanation: '"Do you" is the correct auxiliary + subject combination to ask a present simple question with the main verb "watch".' },
        { id: 'g20', text: ['20. Suzanna _____ swimming.'], options: ['no likes', 'doesn’t like', '’s not like'], correct: 1, explanation: '"Doesn\'t like" uses the correct negative auxiliary for the singular third-person subject "Suzanna".' }
      ]
    },
    {
      id: 'vocabulary',
      title: 'VOCABULARY',
      instructions: 'a What is the missing word? Tick (✓) A, B, or C.\nb Tick (✓) A, B, or C to complete the sentences.',
      questions: [
        { id: 'v1', text: ['1. The concert’s _____ Saturday 2nd July.'], options: ['in', 'at', 'on'], correct: 2, explanation: 'We always use the preposition "on" with specific days and dates.' },
        { id: 'v2', text: ['2. February, March, _____, May.'], options: ['January', 'June', 'April'], correct: 2, explanation: 'April is the month that comes between March and May.' },
        { id: 'v3', text: ['3. October, November, _____.'], options: ['January', 'December', 'September'], correct: 1, explanation: 'December is the month that directly follows November.' },
        { id: 'v4', text: ['4. first, _____, third, fourth.'], options: ['second', 'fifth', 'two'], correct: 0, explanation: '"Second" is the ordinal number that comes between first and third.' },
        { id: 'v5', text: ['5. fourteenth, thirteenth, _____.'], options: ['twelfth', 'fifteenth', 'eleventh'], correct: 0, explanation: 'The numbers are counting backwards, so "twelfth" comes before thirteenth.' },
        { id: 'v6', text: ['6. twentieth, _____, twenty-second.'], options: ['thirty-first', 'twentieth-one', 'twenty-first'], correct: 2, explanation: '"Twenty-first" is the ordinal number that falls between twentieth and twenty-second. "Twentieth-one" is incorrect English.' },
        { id: 'v7', text: ['7. June, _____, August.'], options: ['July', 'September', 'Autumn'], correct: 0, explanation: 'July is the month that falls between June and August.' },
        { id: 'v8', text: ['8. My cousin’s birthday’s _____ December.'], options: ['in', 'at', 'on'], correct: 0, explanation: 'We always use the preposition "in" for months of the year when no specific day is mentioned.' },
        { id: 'v9', text: ['9. We live in a small _____, not a city.'], options: ['mountain', 'palace', 'village'], correct: 2, explanation: 'A "village" is a small settlement, making it a logical contrast to a "city". You cannot live in a mountain, only on or near one.' },
        { id: 'v10', text: ['10. A Does Riccardo play the piano?', 'B No, he’s an _____.'], options: ['accordionist', 'accordion', 'accordioner'], correct: 0, explanation: 'An "accordionist" is the noun for a person who plays the accordion. "Accordion" is the instrument itself.' },
        { id: 'v11', text: ['11. Playing the _____ isn’t very different from playing the piano.'], options: ['saxophone', 'keyboard', 'trumpet'], correct: 1, explanation: 'A "keyboard" has keys arranged in the same layout as a piano, making them very similar to play. A saxophone and trumpet are completely different.' },
        { id: 'v12', text: ['12. It doesn’t often rain in the _____.'], options: ['palace', 'desert', 'mountain'], correct: 1, explanation: 'A "desert" is defined by its lack of rainfall. It rains frequently in many mountainous areas.' },
        { id: 'v13', text: ['13. Patty plays the drums. She’s a _____.'], options: ['drum player', 'drummist', 'drummer'], correct: 2, explanation: 'The specific noun for someone who plays the drums is a "drummer".' },
        { id: 'v14', text: ['14. A What time do you _____ the office on Fridays?', 'B At 6.00.'], options: ['leave', 'decide', 'arrive'], correct: 0, explanation: '"Leave" fits the context of asking what time someone finishes their workday. "Arrive" would mean starting the day at 6:00 PM.' },
        { id: 'v15', text: ['15. Her son is a keyboard _____ in a band.'], options: ['singer', 'dancer', 'player'], correct: 2, explanation: 'The standard collocation is to be a keyboard "player".' },
        { id: 'v16', text: ['16. Do you play a _____ instrument?'], options: ['music', 'musician', 'musical'], correct: 2, explanation: '"Musical" is the adjective needed to modify the noun "instrument".' },
        { id: 'v17', text: ['17. Sabrina’s daughter is a famous _____.'], options: ['violinnist', 'violinist', 'violinner'], correct: 1, explanation: '"Violinist" is the correct spelling for someone who plays the violin. We do not double the "n".' },
        { id: 'v18', text: ['18. My bed is very _____. I always sleep well in it.'], options: ['inside', 'comfortable', 'strange'], correct: 1, explanation: '"Comfortable" explains why the speaker sleeps well. A strange bed would likely cause bad sleep.' },
        { id: 'v19', text: ['19. A I _____ winter in London. It’s awful!', 'B You’re right. It’s cold, dark and depressing.'], options: ['love', 'don’t mind', 'hate'], correct: 2, explanation: '"Hate" is the only verb that matches the strong negative opinion expressed by "It\'s awful!".' },
        { id: 'v20', text: ['20. I think my grandmother’s beautiful gold ring is _____.'], options: ['valuable', 'surprised', 'sell'], correct: 0, explanation: '"Valuable" means worth a lot of money, which fits a "beautiful gold ring". "Sell" is a verb, and a ring cannot be "surprised".' }
      ]
    },
    {
      id: 'pronunciation',
      title: 'PRONUNCIATION',
      instructions: 'a Which word has a different sound? Tick (✓) A, B, or C.\nb Which is the stressed syllable? Tick (✓) A, B, or C.',
      questions: [
        { id: 'p1', text: ['1. Which word has a different sound?'], options: ['b<b>eau</b>tiful', 'tr<b>u</b>mpet', 'm<b>u</b>sic'], correct: 1, explanation: '"Trumpet" has the short /ʌ/ (uh) sound. "Beautiful" and "music" both share the long /juː/ sound.' },
        { id: 'p2', text: ['2. Which word has a different sound?'], options: ['pla<b>y</b>er', '<b>y</b>oung', 'wh<b>y</b>'], correct: 2, explanation: '"Why" has the /aɪ/ (eye) diphthong. In "player" and "young", the \'y\' acts as a consonant /j/ sound.' },
        { id: 'p3', text: ['3. Which word has a different sound?'], options: ['<b>Th</b>ursday', '<b>th</b>ird', 'mo<b>th</b>er'], correct: 2, explanation: '"Mother" uses the voiced "th" sound /ð/. "Thursday" and "third" use the voiceless "th" sound /θ/.' },
        { id: 'p4', text: ['4. Which word has a different sound?'], options: ['k<b>ey</b>s', 'h<b>igh</b>', 'b<b>uy</b>'], correct: 0, explanation: '"Keys" has the long /iː/ vowel sound. "High" and "buy" both share the /aɪ/ (eye) diphthong.' },
        { id: 'p5', text: ['5. Which word has a different sound?'], options: ['arr<b>i</b>ve', 'v<b>i</b>llage', 'ins<b>i</b>de'], correct: 1, explanation: 'The \'i\' in "village" makes a short /ɪ/ sound. "Arrive" and "inside" both use the long /aɪ/ (eye) diphthong.' },
        { id: 'p6', text: ['6. Which is the stressed syllable?'], options: ['no|<b>VEM</b>|ber', '<b>NO</b>|vem|ber', 'no|vem|<b>BER</b>'], correct: 0, explanation: 'The word "November" is stressed on the second syllable (no-VEM-ber). The other options place the stress incorrectly.' },
        { id: 'p7', text: ['7. Which is the stressed syllable?'], options: ['fan|<b>TAS</b>|tic', '<b>FAN</b>|tas|tic', 'fan|tas|<b>TIC</b>'], correct: 0, explanation: 'The word "fantastic" is stressed on the second syllable (fan-TAS-tic). The other options are incorrect.' },
        { id: 'p8', text: ['8. Which is the stressed syllable?'], options: ['<b>IN</b>|stru|ment', 'in|<b>STRU</b>|ment', 'in|stru|<b>MENT</b>'], correct: 0, explanation: 'The word "instrument" is stressed on the first syllable (IN-stru-ment). Stressing the middle or end is incorrect.' },
        { id: 'p9', text: ['9. Which is the stressed syllable?'], options: ['<b>CLAS</b>|si|cal', 'clas|<b>SI</b>|cal', 'clas|si|<b>CAL</b>'], correct: 0, explanation: 'The word "classical" is stressed on the first syllable (CLAS-si-cal). The other options place the stress on the wrong syllables.' },
        { id: 'p10', text: ['10. Which is the stressed syllable?'], options: ['ac|<b>COR</b>|di|on', '<b>AC</b>|cor|di|on', 'ac|cor|di|<b>ON</b>'], correct: 0, explanation: 'The word "accordion" is stressed on the second syllable (ac-COR-di-on). Stressing the first or last syllable is a common mistake.' }
      ]
    }
  ]
};

export default function App() {
  const [view, setView] = useState('start');
  const [student, setStudent] = useState({ name: '', class: '' });
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<string | null>(null);

  const totalQuestions = testData.sections.reduce((acc, s) => acc + s.questions.length, 0);

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    if (student.name.trim()) { setView('test'); window.scrollTo(0, 0); }
  };

  const calculateScore = () => {
    let score = 0;
    testData.sections.forEach(s => s.questions.forEach(q => { if (answers[q.id] === q.correct) score++; }));
    return score;
  };

  const handleFinishTest = async () => {
    const scoreVal = calculateScore();
    const detailsArray = testData.sections.flatMap(section =>
      section.questions.map(q => {
        const studentAns = answers[q.id];
        const choice = studentAns !== undefined ? ['A','B','C'][studentAns] : 'Blank';
        return studentAns === q.correct ? '✓' : `X(${choice})`;
      })
    );

    if (GOOGLE_WEBHOOK_URL) {
      setIsSubmitting(true);
      const formData = new FormData();
      formData.append('name', student.name);
      formData.append('className', student.class || 'N/A');
      formData.append('level', TEST_LEVEL);
      formData.append('unit', TEST_UNIT);
      formData.append('score', String(scoreVal));
      formData.append('total', String(totalQuestions));
      formData.append('percentage', ((scoreVal / totalQuestions) * 100).toFixed(0) + '%');
      formData.append('details', JSON.stringify(detailsArray));

      try {
        await fetch(GOOGLE_WEBHOOK_URL, { method: 'POST', mode: 'no-cors', body: formData });
        setSubmitStatus('success');
      } catch (e) { setSubmitStatus('error'); }
      setIsSubmitting(false);
    }
    setView('results');
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-slate-100 font-sans pb-20 text-slate-800 selection:bg-indigo-200">
      <header className="bg-indigo-700 text-white shadow-md sticky top-0 z-50 p-6">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3 w-full sm:w-auto justify-center sm:justify-start">
            <IconBookOpen className="w-8 h-8 text-indigo-200" />
            <h1 className="text-2xl font-bold tracking-tight">English File <span className="font-light lowercase">{TEST_LEVEL}</span></h1>
          </div>
          {view === 'test' && <div className="bg-indigo-800/50 py-2 px-4 rounded-full text-sm self-center">Progress: {Object.keys(answers).length} / {totalQuestions}</div>}
        </div>
      </header>

      <main className="max-w-3xl mx-auto p-4 mt-12 text-left">
        {view === 'start' && (
          <div className="bg-white p-10 rounded-2xl shadow-xl max-w-md mx-auto border border-slate-200 text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-2xl font-black mb-8 uppercase tracking-tight text-slate-800">QUICK TEST UNIT {TEST_UNIT}</h2>
            <form onSubmit={handleStart} className="space-y-6 text-left">
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-2 px-1 uppercase tracking-wider">Student Name</label>
                <input placeholder="Enter name" className="w-full p-4 border-2 border-slate-100 rounded-xl focus:border-indigo-500 outline-none transition-all font-medium bg-slate-50" required onChange={e => setStudent({...student, name: e.target.value})} />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-2 px-1 uppercase tracking-wider">Class / Group</label>
                <input placeholder="e.g. Sonaca 3" className="w-full p-4 border-2 border-slate-100 rounded-xl focus:border-indigo-500 outline-none transition-all font-medium bg-slate-50" onChange={e => setStudent({...student, class: e.target.value})} />
              </div>
              <button className="w-full bg-indigo-600 text-white font-bold py-4 rounded-xl hover:bg-indigo-700 shadow-lg uppercase tracking-widest transition-all">Start Test</button>
            </form>
          </div>
        )}

        {view === 'test' && (
          <div className="space-y-6 animate-in fade-in duration-700">
            {testData.sections.map((section) => (
              <div key={section.id} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="bg-slate-50 border-b p-6 text-center border-slate-100">
                  <h3 className="text-xl font-bold text-indigo-950 uppercase tracking-widest">{section.title}</h3>
                  <p className="text-sm text-slate-400 italic mt-1 font-medium whitespace-pre-line">{section.instructions}</p>
                </div>
                <div className="divide-y divide-slate-50">
                  {section.questions.map((q) => (
                    <div key={q.id} className="p-6 hover:bg-slate-50/50 transition-colors">
                      <div className="font-medium text-slate-800 mb-4 text-left text-lg leading-relaxed [&_b]:font-black [&_b]:text-indigo-600">
                        {q.text.map((line, idx) => (
                          <p key={idx} dangerouslySetInnerHTML={{ __html: line }}></p>
                        ))}
                      </div>
                      <div className="space-y-3">
                        {q.options.map((option, optIndex) => (
                          <label key={optIndex} className={`flex items-center p-4 rounded-xl cursor-pointer border-2 transition-all ${answers[q.id] === optIndex ? 'border-indigo-500 bg-indigo-50 font-bold shadow-sm' : 'border-slate-100 hover:bg-slate-50'}`}>
                            <input type="radio" checked={answers[q.id] === optIndex} onChange={() => setAnswers(prev => ({ ...prev, [q.id]: optIndex }))} className="mr-4 w-5 h-5 accent-indigo-600 shadow-none border-0" />
                            <span className="font-semibold text-slate-400 mr-2 uppercase">{['A','B','C'][optIndex]}.</span>
                            <span className="text-slate-700 text-left [&_b]:font-black [&_b]:text-indigo-600" dangerouslySetInnerHTML={{ __html: option }}></span>
                          </label>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            <button onClick={handleFinishTest} disabled={isSubmitting} className="w-full mt-8 bg-emerald-600 text-white font-black py-6 rounded-2xl shadow-lg hover:bg-emerald-700 uppercase tracking-widest flex justify-center items-center gap-3 transition-all transform active:scale-95 shadow-emerald-200">
              {isSubmitting ? 'Saving Results...' : 'Finish & Submit Test'}
            </button>
          </div>
        )}

        {view === 'results' && (
          <div className="max-w-3xl mx-auto space-y-8 animate-in zoom-in-95 duration-500 pb-20 text-center">
            <div className="bg-white p-12 rounded-[3rem] shadow-2xl border border-slate-100 relative">
              <div className="absolute top-0 left-0 w-full h-3 bg-indigo-600 rounded-t-[3rem]"></div>
              <h2 className="text-slate-400 font-bold uppercase tracking-widest text-xs">Final Result</h2>
              <div className="text-8xl font-black text-indigo-600 my-6 tracking-tighter">{calculateScore()} <span className="text-3xl text-slate-300">/ {totalQuestions}</span></div>
              <p className="text-2xl font-bold text-slate-700 tracking-tight uppercase border-b border-slate-100 pb-4 inline-block">{student.name}</p>
              {submitStatus === 'success' && <div className="mt-8 flex justify-center"><div className="bg-emerald-50 text-emerald-700 px-6 py-3 rounded-full font-bold flex items-center gap-2 border border-emerald-100 uppercase tracking-widest text-xs"><IconCheckCircle className="w-5 h-5" /> Saved to Gradebook</div></div>}
              <button onClick={() => window.location.reload()} className="mt-8 flex items-center gap-2 mx-auto text-indigo-600 font-bold hover:underline uppercase tracking-widest text-sm"><IconRotateCcw className="w-5 h-5" /> Restart Test</button>
            </div>

            <div className="bg-white rounded-3xl shadow-lg p-8 border border-slate-200 text-left">
              <h3 className="text-2xl font-black text-slate-800 border-b border-slate-100 pb-4 mb-8 uppercase text-center sm:text-left tracking-tight">Test Review</h3>
              <div className="space-y-12">
                {testData.sections.map((section) => (
                  <div key={section.id} className="space-y-6">
                    <h4 className="text-xl font-bold text-indigo-950 bg-indigo-50 inline-block px-4 py-1 rounded-lg uppercase tracking-wider">{section.title}</h4>
                    <div className="space-y-6">
                      {section.questions.map((q) => {
                        const studentAnswer = answers[q.id];
                        const isCorrect = studentAnswer === q.correct;
                        return (
                          <div key={q.id} className={`p-6 rounded-2xl border-2 ${isCorrect ? 'border-emerald-100 bg-emerald-50/20' : 'border-red-100 bg-red-50/20'}`}>
                            <div className="font-medium text-slate-800 mb-4 text-left [&_b]:font-black [&_b]:text-indigo-600">
                              {q.text.map((line, idx) => (
                                <p key={idx} dangerouslySetInnerHTML={{ __html: line }}></p>
                              ))}
                            </div>
                            <div className="space-y-2 mb-4">
                              {q.options.map((opt, i) => {
                                const isThisCorrect = i === q.correct;
                                const isThisSelected = i === studentAnswer;
                                let style = 'border-slate-100 text-slate-400 opacity-60';
                                if (isThisCorrect) style = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold shadow-sm scale-[1.02]';
                                else if (isThisSelected) style = 'bg-red-50 border-red-500 text-red-950 font-bold';
                                return (
                                  <div key={i} className={`p-4 rounded-xl border flex justify-between items-center transition-all ${style}`}>
                                    <span>
                                      <span className="mr-2 font-bold uppercase text-slate-400">{['A','B','C'][i]}.</span>
                                      <span className="[&_b]:font-black [&_b]:text-indigo-600" dangerouslySetInnerHTML={{ __html: opt }}></span>
                                    </span>
                                    {isThisCorrect && <IconCheckCircle className="w-6 h-6 text-emerald-600 flex-shrink-0" />}
                                    {isThisSelected && !isThisCorrect && <IconXCircle className="w-6 h-6 text-red-600 flex-shrink-0" />}
                                  </div>
                                );
                              })}
                            </div>
                            <div className="p-4 bg-white rounded-xl border border-slate-100 shadow-sm text-sm text-slate-700">
                              <span className="font-black text-indigo-950 uppercase text-xs tracking-widest border-b border-indigo-100 pb-1 mb-2 inline-block">Explanation:</span>
                              <p className="mt-1 text-slate-600 text-left italic font-medium leading-relaxed">{q.explanation}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}