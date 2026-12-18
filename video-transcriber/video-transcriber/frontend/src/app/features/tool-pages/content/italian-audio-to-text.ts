import { ToolPageContent } from '../tool-page.model';

export const CONTENT: ToolPageContent = {
  eyebrow: 'Italian audio to text',
  h1: 'Italian audio to text, with accents and apostrophes',
  lead: 'Turn Italian speech from a video, a voice note or a lecture recording into text with the accents in place and a time on each line. Da audio a testo, free and with no login.',
  browserLead:
    'Turn Italian speech from a video, a voice note or a lecture recording into text with the accents in place and a time on each line. Da audio a testo, free, with no login, and the file never leaves your device.',
  dropKind: 'video',
  dropNoun: 'Italian video or audio',

  whyTitle: 'Italian speech to text, written the Italian way',
  why: [
    'Italian is spoken by tens of millions of people in Italy, Switzerland, San Marino and Italian communities all over the world. People search for da audio a testo, trascrizione audio or trascrivere un video when they need a lezione, a riunione, an intervista, a podcast or a vocale di WhatsApp as text. Students call the job sbobinatura: typing out a lecture so it can be read, searched and revised. This page gives you Italian text with a timestamp on every line, and it opens the uploader with Italian already chosen under Language.',
    'In our measurements Italian is the language a recogniser handles best: with the larger model it had the lowest error rate of the 16 languages we tested. That was read speech in a quiet room, so a real recording will do worse, and the sections below say what to check.',
  ],

  workedExample: {
    title: "Proofread a timestamped question",
    text: "Illustrative example: “È pronto il caffè?” uses È for “is” and an accent in caffè. If the draft reads “E pronto,” replay the question before deciding whether you heard è or the conjunction e.",
  },

  sections: [
    {
      title: 'The accents and small words to check',
      bullets: [
        {
          title: 'è and e.',
          text: 'è (is) and e (and) are different words, and one accent separates them. Search the text for both before you publish, and look at perché, più, città, già and the other words that end in an accented vowel.',
        },
        {
          title: 'Apostrophes.',
          text: 'Italian cuts a word short before a vowel: l’amico, un’amica, dell’anno, c’è. The transcript usually writes them, but a missing or extra apostrophe changes the word, so read the l’ and un’ forms once.',
        },
        {
          title: 'Double letters.',
          text: 'Doubled consonants change the meaning: nono (ninth) and nonno (grandfather), caro (dear) and carro (cart). If a doubled letter looks odd, replay the timestamped line before you correct it.',
        },
        {
          title: 'Tu and Lei.',
          text: 'The formal you, Lei, is often written with a capital L in letters and formal talks. That is a convention a recogniser does not always follow, so check it if the text will be published.',
        },
      ],
    },
    {
      title: 'Italian recordings and regional speech',
      paragraphs: [
        'Standard Italian is what news, lectures and most podcasts use. Regional accents, from Milan to Naples to Palermo, change the sound but not the writing. Dialects such as Neapolitan, Venetian or Sardinian are different languages from Italian and are not written reliably, so expect gaps wherever speakers slip into them.',
        'Lectures, meetings and interviews are full of names, course titles and technical words. Put those into the vocabulary hint under More options, spelled the way you want them to appear, and they will be written correctly much more often. If speakers mix in English, keep the language on Italian and check those passages.',
      ],
    },
    {
      title: 'How accurate is Italian transcription here?',
      paragraphs: [
        'We tested the two models behind Standard and High accuracy on 30 clean Italian clips, people reading sentences aloud. Standard got about 6 words in 100 wrong and High accuracy fewer than 2, the lowest of the 16 languages we measured. Everyday speech, with hesitations and people talking over each other, is harder than read sentences.',
        'On 10 clips made to sound like a chat-app voice note, Standard went from about 6 to about 9 wrong words in 100, while High accuracy stayed at about 1. So for a vocale, a phone call, a noisy room or text you will publish, choose High accuracy; for clean speech, Standard is a reasonable quick choice.',
      ],
    },
  ],

  howTitle: 'How to convert Italian audio to text',
  howToDescription:
    'Add an Italian recording, choose the quality, press Transcribe, check the accents and names and download the transcript.',
  steps: [
    {
      title: 'Add your Italian recording',
      text: 'Put the file in the drop box above, or press Choose a file. Phone videos, WhatsApp voice notes and MP3 or M4A recordings all work. The uploader opens with Italian chosen under Language.',
    },
    {
      title: 'Choose the quality, then press Transcribe',
      text: 'Standard is good for clear speech. For voice notes, calls, noise or anything you will publish, High accuracy or Best accuracy is slower and makes fewer mistakes. Then press Transcribe.',
      browser: {
        text: 'Standard is good for clear speech. For voice notes, calls, noise or anything you will publish, High accuracy or Best accuracy is slower and makes fewer mistakes, if your device offers them (a choice it cannot run is greyed out, with the reason); each is a larger first-time download. Then press Transcribe.',
      },
    },
    {
      title: 'Follow the progress',
      text: 'Lines appear with their times while the file is processed. Enhance audio is on by default and evens out quiet speakers.',
      browser: {
        text: 'Lines appear with their times while the file is processed. Enhance audio is on by default and evens out quiet speakers. The first time, your browser also downloads the speech model once and keeps it for later.',
      },
    },
    {
      title: 'Check the accents and names, then download',
      text: 'Read the lines marked as unsure, look at è and e, at apostrophes and at numbers, then download TXT, SRT, VTT, Markdown, JSON or PDF.',
    },
  ],

  formatsTitle: 'Files and downloads for Italian transcripts',
  formatsIntro:
    'Whatever the recording format, only its sound is read. Accented letters such as è, à and ù are kept in every download, saved as UTF-8.',
  uploadTitle: 'Files you can add',
  accepts: ['MP4', 'MP3', 'M4A', 'WAV', 'OPUS', 'OGG', 'MOV', 'WEBM'],
  downloads: [
    { name: 'TXT', use: 'Italian text to read, quote and paste' },
    { name: 'SRT', use: 'Italian subtitles (sottotitoli) for players and editors' },
    { name: 'VTT', use: 'Italian subtitles for web video' },
    { name: 'PDF', use: 'a printable transcript' },
    { name: 'Markdown', use: 'text with headings and times' },
    { name: 'JSON', use: 'lines and times for your own tools' },
  ],

  tipsTitle: 'Tips for better Italian transcripts',
  tips: [
    {
      title: 'Set the language to Italian.',
      text: 'Auto-detect decides from the start of the file. A recording that opens with music, or with an English greeting, can be taken for another language. Choosing Italian avoids that.',
    },
    {
      title: 'Choose High accuracy for a vocale or a call.',
      text: 'On compressed phone audio the smaller model lost about three points in our test and the larger one nothing. For anything that came through a chat app, the larger one is worth the wait.',
    },
    {
      title: 'Put names and course words in the vocabulary hint.',
      text: 'Names of people, schools and places, such as Università di Bologna or Piazza Navona, and subject words from a lecture, come out correctly more often when they are in the hint under More options.',
    },
    {
      title: 'Search for è before you publish.',
      text: 'One search for è, and one for e, shows the places where the accent decides the meaning. It takes a minute and catches the most common slip in Italian text.',
    },
  ],

  faqs: [
    {
      question: 'Can I convert Italian audio to text for free?',
      answer:
        '{limits} There is no sign-up and no daily or monthly quota, so you can transcribe as many Italian recordings as you like.',
      browser: {
        answer:
          'Yes. There is no sign-up, no limit on length and no daily or monthly quota. The recording is transcribed on your own device and is not uploaded, so a long file just takes longer, depending on your phone or computer.',
      },
    },
    {
      question: 'How accurate is Italian speech to text?',
      answer:
        'Very good for clear speech. On 30 clean clips, Standard got about 6 words in 100 wrong and High accuracy fewer than 2. Noise, dialect and several people at once make it worse, and names and numbers need the most checking.',
    },
    {
      question: 'Does it write the accents and apostrophes in Italian?',
      answer:
        'Yes, the transcript carries è, à, ì, ò and ù and the apostrophe in forms like l’amico. Words that differ only by an accent, such as e and è, can still be mixed up, so check them against the audio.',
    },
    {
      question: 'Can I get English text from Italian audio?',
      answer:
        'Yes. In More options, set Output to Translate to English. The translation is automatic, so read it before you use it, especially for names and numbers.',
    },
    {
      question: 'Can I make Italian subtitles for a video?',
      answer:
        'Yes. Transcribe the video, correct the text, download SRT or VTT and add that file as the subtitles of your video in YouTube Studio or in your editor. The guide to adding subtitles shows each step.',
    },
  ],

  links: [
    {
      label: 'Translate speech to English',
      path: '/translate-audio-to-english',
      note: 'Get an English draft of an Italian interview, talk or meeting.',
    },
    {
      label: 'Lecture to text',
      path: '/lecture-to-text',
      note: 'Do your sbobinatura in minutes: a long lezione as searchable text with times.',
    },
    {
      label: 'How to add subtitles to a video',
      path: '/guides/how-to-add-subtitles-to-a-video',
      note: 'Put the Italian SRT or VTT file on a video in YouTube, VLC or an editor.',
    },
    {
      label: 'Whisper accuracy by language',
      path: '/guides/whisper-accuracy-by-language',
      note: 'Italian measured on 30 test clips: about 6 wrong words in 100 on Standard and fewer than 2 on High accuracy.',
    },
  ],
};
