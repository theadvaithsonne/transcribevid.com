import { ToolPageContent } from '../tool-page.model';

export const CONTENT: ToolPageContent = {
  eyebrow: 'Punjabi audio to text',
  h1: 'Punjabi (Gurmukhi) audio to text: rough output with timestamps',
  lead: 'Turn Punjabi speech from a video, a voice note or a recording into Gurmukhi text with a time on every line. ਆਡੀਓ ਤੋਂ ਟੈਕਸਟ, free and with no login. Punjabi is one of the hardest languages we measured: most words come out wrong, so this is a rough guide to a recording, not text to publish.',
  browserLead:
    'Turn Punjabi speech from a video, a voice note or a recording into Gurmukhi text with a time on every line. ਆਡੀਓ ਤੋਂ ਟੈਕਸਟ, free, with no login, and the file never leaves your device. Punjabi is one of the hardest languages we measured: most words come out wrong, so this is a rough guide to a recording, not text to publish.',
  dropKind: 'video',
  dropNoun: 'Punjabi video or audio',

  whyTitle: 'Punjabi speech to text: what to expect today',
  why: [
    'We would rather tell you the truth first. In our own test, Punjabi (ਪੰਜਾਬੀ) was one of the weakest languages: with High accuracy about 82 words in 100 were wrong, and with Standard about 102 in 100, which is more wrong words than the clips contain. Most of what you get will be wrong. At best it helps you find the topic, a few words and the place in a long recording where something is said; it is never a text to publish.',
    'Punjabi is spoken in Punjab in India and in Punjab province in Pakistan, and by large communities abroad, for example in Canada and the UK. People bring family voice notes, interviews, talks, podcasts and clips from YouTube or Instagram. The uploader opens with Punjabi already chosen under Language, and every line carries a time. With text this rough, the time is what helps most: replay the line and type the right words yourself.',
  ],

  sections: [
    {
      title: 'Gurmukhi, Shahmukhi and the small marks',
      bullets: [
        {
          title: 'Gurmukhi, not Shahmukhi.',
          text: 'Punjabi is written mostly in Gurmukhi in India and in Shahmukhi, an Urdu-style, right-to-left script, in Pakistan. This page and our test use Gurmukhi. Shahmukhi text is not what you get here, and our test says nothing about how speakers from Pakistan fare.',
        },
        {
          title: 'Hindi letters from Standard.',
          text: 'In all three example clips we looked at closely, Standard wrote the Punjabi in Devanagari, the script of Hindi, even though Punjabi was chosen under Language. High accuracy wrote Gurmukhi in the same clips. If your transcript comes out in Hindi letters, run the file again with High accuracy.',
        },
        {
          title: 'Marks above and below the letters.',
          text: 'Small signs such as the tippi (ੰ), the bindi (ਂ) and the dot under ਸ਼ and ਜ਼ change the spelling and are easy to lose. In the example below, High accuracy wrote ਸਂਦੇਸ for ਸੰਦੇਸ਼ (“message”): a different nasal sign and no dot.',
        },
        {
          title: 'Tone is not written.',
          text: 'Punjabi is a tonal language, and its tones have no mark of their own. The letters ਘ, ਝ, ਢ, ਧ and ਭ are now mostly said as a plain sound with a tone, which makes them easy to confuse with their plain neighbours, for example ਘ with ਕ or ਗ. Check every word that has one of them.',
        },
      ],
    },
    {
      title: 'Punjabi as it is spoken and recorded',
      paragraphs: [
        'Punjabi has regional varieties. In Indian Punjab the main ones are Majhi, Malwai, Doabi and Puadhi, and Majhi is usually taken as the base of the standard written language. Saraiki and Hindko, spoken in Pakistan, are counted by many as separate languages. Our clips were read-aloud sentences, so strong regional speech will be harder than anything we measured.',
        'Everyday Punjabi is mixed with Hindi, Urdu and English: single words such as school, bank and mobile, whole phrases, and a change of language in mid-sentence. Keep Language on Punjabi; English names can go into the vocabulary hint (see the tips).',
        'A song or a music video is harder still: singing, instruments and echo make a recogniser worse, and we measured only read-aloud speech, so do not expect usable lyrics. Verses and hymns from Sikh scripture are in older language mixed with other languages of the region, and we did not test them either.',
      ],
    },
    {
      title: 'One real Punjabi test clip, as each quality wrote it',
      paragraphs: [
        'This is one of the 20 test clips, a sentence of about 6 seconds read aloud. Standard used Devanagari. High accuracy used Gurmukhi and kept the rough order of the sentence, but only four of the 16 words (ਲੋਕ, ਕਦੇ, ਦੇ and ਜਾਂਦੇ) match the reference letter for letter. “Not” (ਨਹੀਂ) came out as ਨੇਂ, and the two words for “write” (ਲਿਖਦੇ ਹਨ) as one, ਲੇਂ.',
      ],
      bullets: [
        { title: 'As read aloud.', text: 'ਲੋਕ ਹੁਣ ਕੰਪਿਊਟਰ ਸਕਰੀਨਾਂ ਉੱਤੇ ਸੰਦੇਸ਼ ਲਿਖਦੇ ਹਨ, ਕਦੇ ਵੀ ਸ਼ਾਰਪਨਰ ਦੇ ਨੇੜੇ ਨਹੀਂ ਜਾਂਦੇ ਹਨ।' },
        { title: 'Standard wrote.', text: 'लोग में कमपूटर स्क्रीमा उते संदेश लिग देहां कधे वी शापना दे मेडे नहीं जान देहां' },
        { title: 'High accuracy wrote.', text: 'ਲੋਕ ਉਨ ਕਮ਼ਿਉਟਰ ਸਕਰੀਮਾ ਉਤੇ ਸਂਦੇਸ ਲੇਂ ਕਦੇ ਭੀ ਸਾਪਨਰ ਦੇ ਨੇਡੇ ਨੇਂ ਜਾਂਦੇ ਆਂ' },
      ],
    },
    {
      title: 'How accurate is Punjabi transcription here?',
      paragraphs: [
        'We tested the two models behind Standard and High accuracy on 20 clean Punjabi clips, people reading sentences aloud. High accuracy got about 82 words in 100 wrong, so most words need fixing. Standard got about 102 in 100 wrong, more than the clips contain, because the count includes words left out and words made up. It is not worth using for Punjabi: High accuracy made about 19 fewer mistakes in every 100 words, and in our three example clips it wrote the right script.',
        'Twenty clips is a small test, and read-aloud sentences are easier than interviews, songs or phone voice notes, so expect a real recording to be worse. The clips were recorded on 28 October 2026 on an ordinary computer, and the browser version of each model uses compact number formats, so real results may be slightly worse still. We did not measure voice messages, calls, noisy rooms or translation to English for Punjabi.',
        'What helps: a short clip, one speaker, no music, Punjabi set by hand and High accuracy. For text you must rely on, such as public subtitles or a record, a human transcriber who reads Gurmukhi is still the safe route.',
      ],
    },
  ],

  howTitle: 'How to convert Punjabi audio to text',
  howToDescription:
    'Add a short, clear Punjabi recording, choose High accuracy, press Transcribe, correct each line while you listen and download the text.',
  steps: [
    {
      title: 'Add a short, clear Punjabi recording',
      text: 'Put the file in the drop box above, or press Choose a file. Begin with a minute or less of one voice. Phone videos, WhatsApp voice notes and MP3 or M4A recordings all work. The uploader opens with Punjabi chosen under Language.',
    },
    {
      title: 'Choose High accuracy, then press Transcribe',
      text: 'For Punjabi, Standard is not worth using: it got about 102 wrong words in 100 in our test and can write Hindi letters. Pick High accuracy (Best accuracy does not support Punjabi), then press Transcribe.',
      browser: {
        text: 'For Punjabi, Standard is not worth using: it got about 102 wrong words in 100 in our test and can write Hindi letters. Pick High accuracy, a larger first-time download (Best accuracy does not support Punjabi). Then press Transcribe.',
      },
    },
    {
      title: 'Follow the progress',
      text: 'Lines appear with their times while the file is processed. Enhance audio and Skip silence & music are on by default; the second keeps quiet and music away from the model, where it tends to make up lines.',
      browser: {
        text: 'Lines appear with their times while the file is processed. Enhance audio and Skip silence & music are on by default; the second keeps quiet and music away from the model, where it tends to make up lines. The first time, your browser also downloads the speech model once and keeps it for later.',
      },
    },
    {
      title: 'Correct each line against the audio, then download',
      text: 'Play each line from its time and fix it in the editor, starting with lines marked as unsure, names and numbers. Then download TXT, SRT, VTT, Markdown, JSON or PDF.',
    },
  ],

  formatsTitle: 'Files and downloads for Punjabi transcripts',
  formatsIntro:
    'Whatever the recording format, only its sound is read. The text stays in Gurmukhi script in the TXT, SRT, VTT, Markdown and JSON downloads, saved as UTF-8.',
  uploadTitle: 'Files you can add',
  accepts: ['MP4', 'MP3', 'M4A', 'WAV', 'OPUS', 'OGG', 'MOV', 'WEBM'],
  downloads: [
    { name: 'TXT', use: 'Punjabi text to correct, quote and paste' },
    { name: 'SRT', use: 'Punjabi subtitles for players and editors, once corrected' },
    { name: 'VTT', use: 'Punjabi subtitles for web video, once corrected' },
    { name: 'PDF', use: 'a printable transcript' },
    { name: 'Markdown', use: 'text with headings and times' },
    { name: 'JSON', use: 'lines and times for your own tools' },
  ],

  tipsTitle: 'Tips for the best Punjabi result',
  tips: [
    {
      title: 'Test a short, clean stretch first.',
      text: 'A minute of one person speaking clearly in a quiet room shows what this page can do with your kind of voice. If that minute is mostly wrong, so is an hour.',
    },
    {
      title: 'Set Punjabi yourself.',
      text: 'Punjabi is related to Hindi and Urdu, and a recording that opens with music or an English line can be taken for another language. Choose Punjabi under Language.',
    },
    {
      title: 'Give names to the vocabulary hint.',
      text: 'Put names of people, places and brands into the hint under More options, spelled as you want them. We did not measure its effect for Punjabi, so check every name anyway.',
    },
    {
      title: 'Saving Gurmukhi text and subtitles.',
      text: 'TXT, SRT, VTT and Markdown are saved as UTF-8, which current editors and players read correctly. If a player shows boxes, choose a font with Gurmukhi in its subtitle settings, for example Noto Sans Gurmukhi.',
      browser: {
        text: 'TXT, SRT, VTT and Markdown are saved as UTF-8, which current editors and players read correctly. If a player shows boxes, choose a font with Gurmukhi in its subtitle settings, for example Noto Sans Gurmukhi. For a Punjabi PDF, your browser opens its print window: choose Save as PDF there.',
      },
    },
  ],

  faqs: [
    {
      question: 'Can I convert Punjabi audio to text for free?',
      answer:
        '{limits} There is no sign-up and no daily or monthly quota, so you can try as many Punjabi recordings as you like.',
      browser: {
        answer:
          'Yes. There is no sign-up, no limit on length and no daily or monthly quota. The recording is transcribed on your own device and is not uploaded, so a long file just takes longer, depending on your phone or computer.',
      },
    },
    {
      question: 'How accurate is Punjabi speech to text?',
      answer:
        'Poorly. On 20 clean clips of people reading aloud, High accuracy got about 82 words in 100 wrong and Standard about 102 in 100. Treat the result as rough notes with times, play each line against the audio, and test a short clip first.',
    },
    {
      question: 'Why did my Punjabi come out in Hindi letters?',
      answer:
        'In the three example clips we looked at, Standard wrote Devanagari, the script of Hindi, even with Punjabi chosen, while High accuracy wrote Gurmukhi. We did not count how often it happens. If you see Hindi letters, use High accuracy.',
    },
    {
      question: 'Can I get Punjabi as Shahmukhi, in Roman letters or in English?',
      answer:
        'Not as Shahmukhi: the text is Gurmukhi. Not in Roman letters either, because the Roman-letter style here is for Hindi only. English is under More options (Output, Translate to English), but we did not measure it for Punjabi. High accuracy may give the Punjabi back, and Standard, which can translate, got about 102 wrong words in 100, so treat any English as a hint of the topic, not a translation.',
    },
    {
      question: 'Can I use this for Punjabi subtitles or a transcript I will publish?',
      answer:
        'Not without correcting every line against the audio, which with this much error can take longer than typing it yourself. For any text you must rely on, a human transcriber who reads Gurmukhi is still the safe route.',
    },
  ],

  links: [
    {
      label: 'Whisper accuracy by language',
      path: '/guides/whisper-accuracy-by-language',
      note: 'How we ran the tests, and a table of 16 other languages to set beside the 82 wrong words in 100 that Punjabi got on High accuracy.',
    },
    {
      label: 'Hindi audio to text',
      path: '/hindi-audio-to-text',
      note: 'The neighbouring language, with far better results on High accuracy, in Devanagari or in Roman letters, for speech that is really Hindi.',
    },
    {
      label: 'How to get a more accurate transcript',
      path: '/guides/accurate-transcripts',
      note: 'Cleaner audio, the right language and a vocabulary hint are what you can do on your side, though a hard language such as Punjabi stays hard.',
    },
    {
      label: 'WhatsApp voice message to text',
      path: '/whatsapp-voice-message-to-text',
      note: 'Save a short Punjabi voice note from a chat and try it here.',
    },
  ],
};
