import { ToolPageContent } from '../tool-page.model';

export const CONTENT: ToolPageContent = {
  eyebrow: 'Tagalog audio to text',
  h1: 'Tagalog (Filipino) audio to text, with timestamps and Taglish tips',
  lead: 'Turn Tagalog speech from a video, a voice message or a recording into text with a time on each line. Gawing teksto ang audio, free and with no login.',
  browserLead:
    'Turn Tagalog speech from a video, a voice message or a recording into text with a time on each line. Gawing teksto ang audio, free, with no login, and the file never leaves your device.',
  dropKind: 'video',
  dropNoun: 'Tagalog video or audio',

  whyTitle: 'Tagalog speech to text, whatever you call the language',
  why: [
    'Tagalog is the first language of tens of millions of people in the Philippines, and Filipino, the national language, is based on it. People search for transkripsyon (transcription), audio to text or voice to text when they need a pulong (meeting), a panayam (interview), a class recording, balita (news), a vlog or a Messenger or Viber voice message as text. This page gives you Tagalog text with a timestamp on every line, and it opens the uploader with Tagalog already chosen under Language.',
    'Tagalog is not a tonal language and is written in the Latin alphabet, largely as it sounds. What makes it hard is how people really talk: Tagalog and English are mixed in one sentence, small words such as ng, nang, din and rin are easy to confuse, and a syllable added to a verb can change when the action happens. On High accuracy, Tagalog came out in the middle of the languages we counted in words, so expect a working draft that you still need to check.',
  ],

  sections: [
    {
      title: 'Taglish, regional speech and names',
      paragraphs: [
        'Many Filipinos mix English into Tagalog in everyday talk, and the mix has a name, Taglish. A sentence such as “Mag-meeting tayo mamaya” (let us have a meeting later) puts an English word inside a Tagalog sentence, and English verbs take Tagalog beginnings, as in i-send mo (send it) or nag-upload (uploaded). With the language set to Tagalog, an English word may be written in English or in a Tagalog spelling, and a few may be missed, so read those words with the audio. We did not measure Taglish.',
        'News and schools use the standard speech based on Manila. Speech from Tagalog-speaking provinces can differ in words and in intonation, and it was not part of our test. Cebuano, Ilocano and the other languages of the Philippines are not forms of Tagalog, and when a speaker moves into one of them, expect wrong or missing text.',
        'Names need the most care. A Filipino name often comes with a form of address (Ate Joy, Kuya Jun, Tita Baby), a Spanish-origin surname whose spelling varies (dela Cruz or de la Cruz, Peña with its ñ) and a nickname. Put the names you expect into the vocabulary hint under More options, spelled the way you want them to appear.',
      ],
    },
    {
      title: 'What to check in Tagalog text',
      bullets: [
        {
          title: 'ng and nang.',
          text: 'Both are said “nang”, but they are different words in writing. Ng marks the owner or the thing acted on, as in aklat ng guro (the teacher’s book); nang means when, so that or in the manner of, as in tumakbo sila nang mabilis (they ran quickly). The plural marker mga is said “ma-nga”, although the first a is not written.',
        },
        {
          title: 'din and rin, daw and raw.',
          text: 'The d usually turns into r after a word that ends in a vowel: ako rin (me too), but mabait din siya (he or she is kind too).',
        },
        {
          title: 'Stress is not written.',
          text: 'Everyday Filipino spelling leaves out stress marks, so baka (cow) and baka (maybe) look the same on the page. The transcript follows normal spelling, so use the rest of the sentence to tell them apart.',
        },
        {
          title: 'A syllable changes the verb.',
          text: 'Kumain (ate), kumakain (is eating) and kakain (will eat) all come from kain (eat), and a short syllable marks the difference. Whole words that are repeated take a hyphen, as in araw-araw (every day) or sari-sari (assorted).',
        },
        {
          title: 'Spoken shortcuts.',
          text: 'In casual speech hindi becomes ’di, iyong becomes ’yung and ito becomes ’to. The transcript may write the short or the long form; search and replace in the editor makes the text consistent.',
        },
        {
          title: 'Numbers, times and money.',
          text: 'Speakers count in Tagalog (isa, dalawa, tatlo), in Spanish-derived words (uno, dos, tres) and in English, sometimes in one sentence. A time is often said as alas-tres ng hapon (three in the afternoon). Check every figure, time and price against the audio.',
        },
      ],
    },
    {
      title: 'What our test says about Tagalog',
      paragraphs: [
        'We tested the two models behind Standard and High accuracy on 20 clean Tagalog clips, people reading sentences aloud. Standard got about 26 words in 100 wrong, roughly one word in four. High accuracy got about 13, roughly one in eight, which is about half as many mistakes. For a text others will read, or for subtitles, choose High accuracy and still check it against the audio; Standard is enough to find the topic or a moment.',
        'Twenty clips is a small sample, the speakers read sentences aloud in a quiet setting, and the test ran on an ordinary computer in late October 2026. The browser version of each model uses compact number formats, which can cost a little accuracy. We did not test Taglish, regional speech, voice messages, phone calls or noisy rooms, so for those you may see more mistakes than the numbers suggest.',
      ],
    },
    {
      title: 'What Tagalog output looks like: one real clip',
      paragraphs: [
        'This is one of the test clips, a sentence of about nine seconds read aloud, with nothing corrected. Roughly, it means: Luna was also honoured by wrestlers like him.',
        'Standard ran din into the word before it and wrote Pinarangalandin, which is not a word, and put na where the sentence needs ng: the small-word slips listed above. High accuracy matched the reference word for word, including mambubuno (wrestler). That is one clip, not the average, so read the text with the audio.',
      ],
      bullets: [
        {
          title: 'What was said.',
          text: 'Pinarangalan din ng mga katulad niyang mambubuno si Luna.',
        },
        {
          title: 'What Standard wrote.',
          text: 'Pinarangalandin na mga katulad niyang mambubuno si Luna.',
        },
        {
          title: 'What High accuracy wrote.',
          text: 'Pinarangalan din ng mga katulad niyang mambubuno si Luna.',
        },
      ],
    },
  ],

  howTitle: 'How to convert Tagalog audio to text',
  howToDescription:
    'Add a Tagalog recording, choose the quality, press Transcribe, check the small words, English terms and names and download the transcript.',
  steps: [
    {
      title: 'Add your Tagalog recording',
      text: 'Put the file in the drop box above, or press Choose a file. Phone videos, voice messages saved as a file and MP3 or M4A recordings all work. The uploader opens with Tagalog chosen under Language.',
    },
    {
      title: 'Choose the quality, then press Transcribe',
      text: 'If others will read the text, choose High accuracy: it made about half as many mistakes as Standard on Tagalog in our test. Standard is enough to find the topic of a clear recording. Then press Transcribe.',
      browser: {
        text: 'If others will read the text, choose High accuracy: it made about half as many mistakes as Standard on Tagalog in our test. It is offered if your device can run it (a choice it cannot run is greyed out, with the reason) and is a larger first-time download. Standard is enough to find the topic of a clear recording. Then press Transcribe.',
      },
    },
    {
      title: 'Follow the progress',
      text: 'Lines appear with their times. Enhance audio is on by default and brings up quiet voices.',
      browser: {
        text: 'Lines appear one after another with their times. Enhance audio is on by default and brings up quiet voices. The first time, your browser also downloads the speech model once and keeps it for later.',
      },
    },
    {
      title: 'Check the small words, English terms and numbers, then download',
      text: 'Read the lines marked as unsure, look at ng and nang, at English words, at names, and at times and prices, then download TXT, SRT, VTT, Markdown, JSON or PDF.',
    },
  ],

  formatsTitle: 'Files and downloads for Tagalog transcripts',
  formatsIntro:
    'Whatever the recording format, only its sound is read. Tagalog uses the Latin alphabet, with ñ in some names, and every download is saved as UTF-8, so every letter is kept.',
  uploadTitle: 'Files you can add',
  accepts: ['MP4', 'MP3', 'M4A', 'WAV', 'OPUS', 'OGG', 'MOV', 'WEBM'],
  downloads: [
    { name: 'TXT', use: 'Tagalog text to read, quote and paste' },
    { name: 'SRT', use: 'Tagalog subtitles for players and editors' },
    { name: 'VTT', use: 'Tagalog subtitles for web video' },
    { name: 'PDF', use: 'a printable transcript' },
    { name: 'Markdown', use: 'text with headings and times' },
    { name: 'JSON', use: 'lines and times for your own tools' },
  ],

  tipsTitle: 'Tips for better Tagalog transcripts',
  tips: [
    {
      title: 'Choose the language yourself.',
      text: 'Auto-detect decides from the start of the file, so a recording that opens with music or an English greeting can be taken for another language. Setting Tagalog avoids that guess.',
    },
    {
      title: 'Pick High accuracy when the text will be read.',
      text: 'In our test it got about 13 words in 100 wrong against about 26 on Standard. For a lecture, an interview or subtitles, the longer wait is worth it.',
    },
    {
      title: 'Give the hint your names and English terms.',
      text: 'People, barangays, schools, shops, brands and course words are more likely to be spelled the way you want them if they are in the vocabulary hint under More options. You still need to check each one.',
    },
    {
      title: 'Read once more for the small words.',
      text: 'Once the content is right, read the text again for ng, nang, din, rin and mga. In our example clip, din and ng were the words Standard got wrong.',
    },
  ],

  faqs: [
    {
      question: 'Can I convert Tagalog audio to text for free?',
      answer:
        '{limits} There is no sign-up and no daily or monthly quota, so you can transcribe as many Tagalog recordings as you like.',
      browser: {
        answer:
          'Yes. There is no sign-up, no limit on length and no daily or monthly quota. The recording is transcribed on your own device and is not uploaded, so a long file just takes longer, depending on your phone or computer.',
      },
    },
    {
      question: 'How accurate is Tagalog speech to text?',
      answer:
        'A usable working draft on High accuracy, a rough one on Standard. On 20 clean clips, Standard got about 26 words in 100 wrong and High accuracy about 13. We did not test mixed Tagalog and English, noise or regional speech, which are likely to make it worse, and names and numbers need the most checking.',
    },
    {
      question: 'Does it understand Taglish, Tagalog mixed with English?',
      answer:
        'We did not measure it. With the language set to Tagalog, an English word may be written in English or in a Tagalog spelling, and a few may be missed, so check them with the audio. If a recording is mostly English with a little Tagalog, set English and try both on a short clip.',
    },
    {
      question: 'Is Tagalog the same as Filipino here?',
      answer:
        'Filipino, the national language of the Philippines, is based on Tagalog, and the Language list calls it Tagalog. Choose it for Filipino speech in the standard style of news and schools. Cebuano and Ilocano are separate languages and are not in the list.',
    },
    {
      question: 'Can I get English text from Tagalog audio?',
      answer:
        'Yes. In More options, set Output to Translate to English. We did not measure the translation for Tagalog, and it is automatic, so read it before you use it, especially for names and numbers.',
    },
  ],

  links: [
    {
      label: 'Translate speech to English',
      path: '/translate-audio-to-english',
      note: 'Get a rough English draft of a Tagalog interview, talk or video; we did not measure Tagalog translation.',
    },
    {
      label: 'Interview transcription',
      path: '/interview-transcription',
      note: 'Turn a Tagalog panayam or research interview into text with a time on each line.',
    },
    {
      label: 'How to add subtitles to a video',
      path: '/guides/how-to-add-subtitles-to-a-video',
      note: 'Put the Tagalog SRT or VTT file on a video in YouTube, VLC or an editor.',
    },
    {
      label: 'Whisper accuracy by language',
      path: '/guides/whisper-accuracy-by-language',
      note: 'How the accuracy test was run and how other languages compared, to set beside the Tagalog figures.',
    },
  ],
};
