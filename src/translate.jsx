import React, { useState } from 'react';

// [עברית, יפנית, רומאג׳י, הגייה בעברית]
export const phrases = [
  ['בוקר טוב', 'おはようございます', 'Ohayou gozaimasu', 'אוהאיו גוזאימאס'],
  ['צהריים טובים / שלום', 'こんにちは', 'Konnichiwa', 'קוניצ׳יווה'],
  ['ערב טוב', 'こんばんは', 'Konbanwa', 'קונבאנווה'],
  ['לילה טוב', 'おやすみなさい', 'Oyasuminasai', 'אויאסומינאסאי'],
  ['תודה רבה', 'ありがとうございます', 'Arigatou gozaimasu', 'אריגאטו גוזאימאס'],
  ['בבקשה', 'お願いします', 'Onegaishimasu', 'אונגאישימאס'],
  ['סליחה', 'すみません', 'Sumimasen', 'סומימאסן'],
  ['כן', 'はい', 'Hai', 'האי'],
  ['לא', 'いいえ', 'Iie', 'איאֶה'],
  ['כמה זה עולה?', 'いくらですか？', 'Ikura desu ka?', 'איקורה דס קה?'],
  ['איך מגיעים ל...?', '...へはどう行きますか？', '...e wa dou ikimasu ka?', '...אֶה ווה דו איקימאס קה?'],
  ['איפה התחנה?', '駅はどこですか？', 'Eki wa doko desu ka?', 'אֶקי ווה דוקו דס קה?'],
  ['איפה השירותים?', 'トイレはどこですか？', 'Toire wa doko desu ka?', 'טוירה ווה דוקו דס קה?'],
  ['את החשבון, בבקשה', 'お会計をお願いします', 'Okaikei wo onegaishimasu', 'אוקאיקיי וו אונגאישימאס'],
  ['אפשר תפריט באנגלית?', '英語のメニューはありますか？', 'Eigo no menyuu wa arimasu ka?', 'אֵיגו נו מניו ווה ארימאס קה?'],
  ['מים, בבקשה', 'お水をください', 'Omizu wo kudasai', 'אומיזו וו קודאסאי'],
  ['בלי חריף, בבקשה', '辛くしないでください', 'Karaku shinaide kudasai', 'קאראקו שינאידה קודאסאי'],
  ['אני צמחונית', 'ベジタリアンです', 'Bejitarian desu', 'בג׳יטריאן דס'],
  ['טעים מאוד!', 'とても美味しいです！', 'Totemo oishii desu!', 'טוטמו אוישי דס!'],
  ['אפשר לשלם בכרטיס?', 'カードで払えますか？', 'Kaado de haraemasu ka?', 'קאדו דה האראמאס קה?'],
  ['אפשר שקית?', '袋をください', 'Fukuro wo kudasai', 'פוקורו וו קודאסאי'],
  ['רק מסתכלת, תודה', '見ているだけです', 'Mite iru dake desu', 'מיטה אירו דאקה דס'],
  ['איפה אפשר לקנות כרטיס?', '切符はどこで買えますか？', 'Kippu wa doko de kaemasu ka?', 'קיפו ווה דוקו דה קאמאס קה?'],
  ['הרכבת הזו מגיעה ל...?', 'この電車は...に行きますか？', 'Kono densha wa ... ni ikimasu ka?', 'קונו דנשה ווה ... ני איקימאס קה?'],
  ['אני צריכה עזרה', '助けてください', 'Tasukete kudasai', 'טאסוקטה קודאסאי'],
  ['אני לא מרגישה טוב', '気分が悪いです', 'Kibun ga warui desu', 'קיבון גה ווארוי דס'],
  ['איפה בית החולים?', '病院はどこですか？', 'Byouin wa doko desu ka?', 'ביואין ווה דוקו דס קה?'],
  ['אני מישראל', 'イスラエルから来ました', 'Isuraeru kara kimashita', 'איסוראֵרו קארה קימאשיטה'],
  ['אני לא מדברת יפנית', '日本語が話せません', 'Nihongo ga hanasemasen', 'ניהונגו גה האנאסמאסן'],
  ['אתה מדבר אנגלית?', '英語を話せますか？', 'Eigo wo hanasemasu ka?', 'אֵיגו וו האנאסמאס קה?'],
  ['אפשר לצלם כאן?', 'ここで写真を撮ってもいいですか？', 'Koko de shashin wo totte mo ii desu ka?', 'קוקו דה שאשין וו טוטה מו אי דס קה?'],
  ['נתראה! / להתראות', 'さようなら', 'Sayounara', 'סאיונארה']
];

export function speakJapanese(text) {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'ja-JP';
  utterance.rate = 0.85;
  const voice = window.speechSynthesis.getVoices().find(v => v.lang && v.lang.startsWith('ja'));
  if (voice) utterance.voice = voice;
  window.speechSynthesis.speak(utterance);
}

const directions = [
  { id: 'he-ja', label: 'עברית ← יפנית', pair: 'he|ja', speech: 'he-IL', placeholder: 'כתבי בעברית…' },
  { id: 'en-ja', label: 'English ← יפנית', pair: 'en|ja', speech: 'en-US', placeholder: 'Type in English…' },
  { id: 'ja-he', label: 'יפנית ← עברית', pair: 'ja|he', speech: 'ja-JP', placeholder: 'כתבי או הדביקי יפנית…' }
];

export default function TranslatePage() {
  const [direction, setDirection] = useState(directions[0]);
  const [input, setInput] = useState('');
  const [result, setResult] = useState('');
  const [status, setStatus] = useState('');
  const [listening, setListening] = useState(false);
  const [search, setSearch] = useState('');

  const translate = async (text) => {
    const query = (text ?? input).trim();
    if (!query) { setStatus('כתבי או אמרי משהו קודם 🙂'); return; }
    setStatus('מתרגמת…');
    setResult('');
    try {
      const response = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(query)}&langpair=${direction.pair}`);
      const data = await response.json();
      const translated = data?.responseData?.translatedText;
      if (!translated) throw new Error('empty');
      setResult(translated);
      setStatus('');
    } catch {
      setStatus('התרגום לא הצליח — בדקי חיבור לאינטרנט ונסי שוב.');
    }
  };

  const listen = () => {
    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Recognition) {
      setStatus('הדפדפן הזה לא תומך בתרגום קולי — אפשר להקליד במקום.');
      return;
    }
    const recognition = new Recognition();
    recognition.lang = direction.speech;
    recognition.interimResults = false;
    setListening(true);
    setStatus('מקשיבה… דברי עכשיו 🎤');
    recognition.onresult = (event) => {
      const heard = event.results[0][0].transcript;
      setInput(heard);
      setListening(false);
      translate(heard);
    };
    recognition.onerror = () => { setListening(false); setStatus('לא שמעתי טוב — נסי שוב או הקלידי.'); };
    recognition.onend = () => setListening(false);
    recognition.start();
  };

  const copyResult = async () => {
    try { await navigator.clipboard.writeText(result); setStatus('הועתק ✅'); }
    catch { setStatus('ההעתקה לא הצליחה בדפדפן הזה.'); }
  };

  const visiblePhrases = phrases.filter(([he]) => !search.trim() || he.includes(search.trim()));

  return (
    <section className="translatePage">
      <h2>תרגום ליפנית 🇯🇵</h2>
      <p className="translateIntro">תרגום בהקלדה או בקול מעברית ואנגלית ליפנית, וגם מיפנית לעברית. למטה מחכה ספר משפטי יומיום עם הגייה והקראה.</p>

      <div className="translateCard">
        <div className="directionRow">
          {directions.map(d => (
            <button key={d.id} className={direction.id === d.id ? 'directionButton activeDirection' : 'directionButton'}
              onClick={() => { setDirection(d); setResult(''); setStatus(''); }}>{d.label}</button>
          ))}
        </div>
        <textarea className="translateInput" rows={3} value={input} placeholder={direction.placeholder}
          onChange={e => setInput(e.target.value)} />
        <div className="translateActions">
          <button className="primaryAction" onClick={() => translate()}>תרגמי</button>
          <button className="secondaryAction" onClick={listen} disabled={listening}>{listening ? 'מקשיבה…' : '🎤 תרגום קולי'}</button>
        </div>
        {status && <p className="translateStatus">{status}</p>}
        {result && (
          <div className="translateResult">
            <p className="resultText" dir={direction.id === 'ja-he' ? 'rtl' : 'ltr'}>{result}</p>
            <div className="translateActions">
              {direction.id !== 'ja-he' && <button className="secondaryAction" onClick={() => speakJapanese(result)}>🔊 השמיעי ביפנית</button>}
              <button className="secondaryAction" onClick={copyResult}>העתקה</button>
            </div>
          </div>
        )}
      </div>

      <h3 className="phraseTitle">משפטים מהיום־יום</h3>
      <input className="phraseSearch" type="search" placeholder="חיפוש משפט… למשל: כמה זה עולה"
        value={search} onChange={e => setSearch(e.target.value)} />
      <div className="phraseGrid">
        {visiblePhrases.map(([he, ja, romaji, pron]) => (
          <article key={he} className="phraseCard">
            <div>
              <strong>{he}</strong>
              <p className="phraseJa" dir="ltr">{ja}</p>
              <p className="phrasePron">{romaji} · {pron}</p>
            </div>
            <button className="speakButton" aria-label={`השמעת ${he} ביפנית`} onClick={() => speakJapanese(ja)}>🔊</button>
          </article>
        ))}
        {visiblePhrases.length === 0 && <p className="translateStatus">לא נמצא משפט כזה — אפשר לתרגם אותו למעלה.</p>}
      </div>
    </section>
  );
}
