import { ToolPageContent } from '../tool-page.model';

export const CONTENT: ToolPageContent = {
  eyebrow: 'Kannada audio to text',
  h1: 'Kannada audio to text: rough notes with timestamps',
  lead: 'Turn Kannada speech from a video, a voice note or a recording into Kannada text with a time on every line. Free Kannada audio to text (ಆಡಿಯೋವನ್ನು ಪಠ್ಯಕ್ಕೆ ಪರಿವರ್ತಿಸಿ), with no login. Kannada is among the hardest languages we measured: even on High accuracy about 71 words in 100 came out wrong, so most of the text will be wrong. Use it as a rough guide to the topic, never as a text to publish.',
  browserLead:
    'Turn Kannada speech from a video, a voice note or a recording into Kannada text with a time on every line. Free Kannada audio to text (ಆಡಿಯೋವನ್ನು ಪಠ್ಯಕ್ಕೆ ಪರಿವರ್ತಿಸಿ), with no login, and the file never leaves your device. Kannada is among the hardest languages we measured: even on High accuracy about 71 words in 100 came out wrong, so most of the text will be wrong. Use it as a rough guide to the topic, never as a text to publish.',
  dropKind: 'video',
  dropNoun: 'Kannada video or audio',

  whyTitle: 'Kannada speech to text: what to expect before you start',
  why: [
    'Kannada is one of the weakest languages on this site. In our own test, on clean clips of people reading sentences aloud, High accuracy got about 71 words in 100 wrong and Standard about 136 in 100. Most of the text is wrong. It can help you find the topic of a recording and a few keywords, but it is not something to publish, quote or hand to anyone who will rely on it.',
    'Kannada (ಕನ್ನಡ) is the official language of Karnataka, whose capital is Bengaluru, and tens of millions of people speak it. People search for Kannada voice to text, Kannada speech to text or ಆಡಿಯೋ ಟು ಟೆಕ್ಸ್ಟ್ (the English words “audio to text” spelt in Kannada letters) when they have a voice note, a lecture, a news clip, an interview or a meeting to turn into text.',
  ],

  sections: [
    {
      title: 'The Kannada numbers, plainly',
      paragraphs: [
        'We tested the two models behind Standard and High accuracy on 20 clean Kannada clips, people reading sentences aloud. High accuracy got about 71 words in 100 wrong. Standard got about 136 in 100, which is more than the number of words spoken, because it also wrote text that nobody said. Of all the languages we measured, Standard did worst on Kannada, so here it is not worth using.',
        'Wrong here means wrong, missing or added, so most of the text needs rewriting. Twenty clips is a small test, and people reading aloud in a quiet room are easier to recognise than real speech, so a phone call or a fast conversation will do worse.',
        'We ran the test on 28 October 2026 on an ordinary computer, and the browser version of each model uses compact number formats, so real results may be slightly worse. We did not measure Best accuracy, voice messages, noise, regional speech or Kannada mixed with English. Choose High accuracy.',
      ],
    },
    {
      title: 'One Kannada sentence, as each quality wrote it',
      paragraphs: [
        'This is one of the 20 test clips, a sentence of about 7 seconds read aloud. Standard wrote in Devanagari, the script of Hindi and Marathi, so none of it is Kannada text, although some of the sounds are close. High accuracy wrote Kannada and got 4 of the 11 words exactly right. The other seven each have a slip: a short vowel where a long one belongs, ದ written as ತ, ಶ as ಷ, ಹಾಗೂ replaced by ಮತ್ತು (both mean “and”), and words broken in two, such as ಮಹಾಸಾಗರ ದಿಂದ for ಮಹಾಸಾಗರದಿಂದ.',
      ],
      bullets: [
        {
          title: 'As read aloud.',
          text: 'ಉತ್ತರದಲ್ಲಿ ಈ ಪ್ರದೇಶವು ಸಾಹೇಲ್ ಮತ್ತು ದಕ್ಷಿಣ ಹಾಗೂ ಪಶ್ಚಿಮದಲ್ಲಿ ಅಟ್ಲಾಂಟಿಕ್ ಮಹಾಸಾಗರದಿಂದ ಸುತ್ತುವರೆದಿದೆ.',
        },
        {
          title: 'Standard wrote.',
          text: 'उत्तरदली इप्रदेश्यो साहेल्मत्त, तक्षिनामत्त, पश्चिमदली, अटलान्टिक महासागर दिन्द सुत्त्वरतिदे',
        },
        {
          title: 'High accuracy wrote.',
          text: 'ಉತ್ತರದಲ್ಲಿ ಇಪ್ರದೆಶವ ಸಾಹೆಲ್ ಮತ್ತು ತಕ್ಷಿಣ ಮತ್ತು ಪಷ್ಚಿ ಮತಲ್ಲಿ ಅಟ್ಲಾಂಟಿಕ್ ಮಹಾಸಾಗರ ದಿಂದ ಸುತ್ತುವರೆದಿದೆ.',
        },
      ],
    },
    {
      title: 'What helps, what does not, and when to use a person',
      bullets: [
        {
          title: 'Short, clear clips.',
          text: 'One person close to the microphone, speaking slowly in a quiet room for a minute or less, gives the recogniser its best chance. Our figures already come from clean clips, so a tidier recording alone will not make the text reliable.',
        },
        {
          title: 'The language and the vocabulary hint.',
          text: 'Choose Kannada by hand under Language. Under More options, put names and special words in the vocabulary hint, spelled in Kannada letters as you want them. We have not measured how much it helps, so check every name anyway.',
        },
        {
          title: 'Long and crowded recordings.',
          text: 'Several voices, music under the speech or a long file give a longer text with the same problems. The times can then be the most useful part: they let you jump to the passage you need and type it yourself.',
        },
        {
          title: 'A human transcriber for text you must rely on.',
          text: 'For a quotation, a legal or medical record, a published subtitle file or a translation, a transcriber who knows Kannada is still the safe route.',
        },
      ],
    },
    {
      title: 'Kannada script and speech: what to check',
      paragraphs: [
        'Kannada has its own script, in which each consonant carries a built-in “a” unless a vowel sign or the halant mark (್) changes it. When two consonants meet, the second is usually written as a smaller shape tucked under the first, called an ottakshara (ಒತ್ತಕ್ಷರ), as in ಮತ್ತು and ದಕ್ಷಿಣ. A missing vowel sign or a wrong conjunct changes the word, so proofread slowly.',
        'Formal written Kannada and everyday speech differ noticeably, because speech shortens word endings: written ಹೋಗುತ್ತಾನೆ (“he goes”) is often said as ಹೋಗ್ತಾನೆ. A transcript may follow the sound, the written form or a mix. Speech also varies by region, from Bengaluru to Dharwad in the north and Mangaluru on the coast. On the coast and in Kodagu, Tulu, Konkani and Kodava are spoken too, and they are separate languages, so a recording that moves into one is likely to come out even worse.',
        'Many Kannada speakers, especially in cities such as Bengaluru, mix English words into a sentence. A word like “meeting” may come out as ಮೀಟಿಂಗ್ in Kannada letters, as meeting in English letters, or as a different Kannada word that sounds close. Numbers may appear as 123 or in Kannada digits (೧೨೩); check years, prices and phone numbers against the audio.',
      ],
    },
  ],

  howTitle: 'How to convert Kannada audio to text',
  howToDescription:
    'Add a short, clear Kannada recording, choose High accuracy, press Transcribe, correct every line against the audio and download the transcript.',
  steps: [
    {
      title: 'Add a short, clear Kannada recording',
      text: 'Put the file in the drop box above, or press Choose a file. Start with a clip of a minute or less. Phone videos, WhatsApp voice notes and MP3 or M4A files all work. Kannada is already chosen under Language.',
    },
    {
      title: 'Choose High accuracy, then press Transcribe',
      text: 'For Kannada, Standard is not worth using: in our test it wrote more wrong words than the clips contain. Pick High accuracy and press Transcribe.',
      browser: {
        text: 'For Kannada, Standard is not worth using: in our test it wrote more wrong words than the clips contain. Pick High accuracy and press Transcribe. It is a larger first-time download, and a choice your device cannot run is greyed out, with the reason.',
      },
    },
    {
      title: 'Follow the progress',
      text: 'The lines appear with their times as the recording is worked through. Enhance audio and Skip silence & music are on by default; leave both on.',
      browser: {
        text: 'The lines appear with their times as the recording is worked through. Enhance audio and Skip silence & music are on by default; leave both on. The first time, your browser also downloads the speech model once and keeps it for later.',
      },
    },
    {
      title: 'Read it against the audio, then download',
      text: 'Play each line from its timestamp and retype what is wrong in the editor; expect to rewrite most of it. Then download TXT, SRT, VTT, Markdown, JSON or PDF.',
    },
  ],

  formatsTitle: 'Files and downloads for Kannada transcripts',
  formatsIntro:
    'Whatever the recording format, only its sound is read. The text stays in Kannada script in every download.',
  uploadTitle: 'Files you can add',
  accepts: ['MP4', 'MP3', 'M4A', 'WAV', 'OPUS', 'OGG', 'MOV', 'WEBM'],
  downloads: [
    { name: 'TXT', use: 'Kannada text to read, correct and paste' },
    { name: 'SRT', use: 'Kannada subtitles for players and editors, once corrected' },
    { name: 'VTT', use: 'Kannada subtitles for web video, once corrected' },
    { name: 'PDF', use: 'a printable transcript' },
    { name: 'Markdown', use: 'text with headings and times' },
    { name: 'JSON', use: 'lines and times for your own tools' },
  ],

  tipsTitle: 'Tips for better Kannada notes',
  tips: [
    {
      title: 'Choose Kannada yourself.',
      text: 'Pick Kannada under Language instead of auto-detect. A clip that opens with music or an English sentence can be taken for another language, and then the whole text comes out in the wrong one.',
    },
    {
      title: 'Keep Skip silence & music on.',
      text: 'In quiet or musical stretches a weak model can write words that nobody said, and this setting keeps those stretches out of the text.',
    },
    {
      title: 'Decide how spoken Kannada should be written.',
      text: 'Before you correct anything, choose whether the final text follows what was said (ಹೋಗ್ತಾನೆ) or the standard written form (ಹೋಗುತ್ತಾನೆ), and keep to it.',
    },
    {
      title: 'Saving Kannada text and subtitles.',
      text: 'TXT, SRT, VTT and Markdown are saved as UTF-8, so Kannada opens correctly in current software. If a letter shows as an empty box, the font has no Kannada, not the file: open it in a font that has Kannada letters, such as Noto Sans Kannada.',
      browser: {
        text: 'TXT, SRT, VTT and Markdown are saved as UTF-8, so Kannada opens correctly in current editors and players. If a letter shows as an empty box, the font has no Kannada, not the file: open it in a font that has Kannada letters, such as Noto Sans Kannada. For a Kannada PDF, your browser opens its print window: choose Save as PDF there.',
      },
    },
  ],

  faqs: [
    {
      question: 'Can I convert Kannada audio to text for free?',
      answer:
        '{limits} There is no sign-up and no daily or monthly quota, so you can try as many Kannada recordings as you like.',
      browser: {
        answer:
          'Yes. There is no sign-up, no limit on length and no daily or monthly quota. The recording is transcribed on your own device and is not uploaded, so a long file only takes longer, depending on your phone or computer. Read the accuracy figures on this page first.',
      },
    },
    {
      question: 'How accurate is Kannada speech to text?',
      answer:
        'Not very. On 20 clean clips, High accuracy got about 71 words in 100 wrong and Standard about 136, which is more wrong words than the clips contain. Most of the text will be wrong, so use it only as a rough guide to the topic and check every line against the audio.',
    },
    {
      question: 'Why is Kannada so much harder than Hindi or Spanish?',
      answer:
        'The likely reason is training data: OpenAI’s paper on Whisper found that a language’s error rate follows closely how much recorded speech of that language the model learned from, and Kannada has far fewer recordings than Spanish. We measured the gap but did not test the reason. Counting adds to it, because Kannada words are long, with endings attached, and a word is wrong if one letter differs.',
    },
    {
      question: 'Can I get English text from Kannada audio?',
      answer:
        'In More options you can set Output to Translate to English. We have not measured how well that works for Kannada, and it works with Standard or Best accuracy but not with High accuracy. Given our Kannada results, expect a rough guide to the meaning at best.',
    },
    {
      question: 'Can I make Kannada subtitles for a video with this?',
      answer:
        'You can download SRT or VTT, but most of the words will be wrong, so the file is not subtitles to publish. You would have to retype nearly every line while you watch or, for a video that matters, ask a human Kannada transcriber. The guide to adding subtitles shows how to put the file on a video.',
    },
  ],

  links: [
    {
      label: 'Whisper accuracy by language',
      path: '/guides/whisper-accuracy-by-language',
      note: 'How the accuracy tests were run, and why a clean read-aloud Kannada clip is easier than real speech.',
    },
    {
      label: 'How to get a more accurate transcript',
      path: '/guides/accurate-transcripts',
      note: 'Cleaner audio, the right language, the quality level and a vocabulary hint matter most when Kannada is hard.',
    },
    {
      label: 'Translate speech to English',
      path: '/translate-audio-to-english',
      note: 'Which quality levels can translate, if you want to try a rough English guide to a short Kannada clip.',
    },
    {
      label: 'How to add subtitles to a video',
      path: '/guides/how-to-add-subtitles-to-a-video',
      note: 'Where to load a corrected Kannada SRT or VTT file once you have retyped the text.',
    },
  ],
};
