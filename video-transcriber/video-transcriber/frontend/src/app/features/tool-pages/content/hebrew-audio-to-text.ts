import { ToolPageContent } from '../tool-page.model';

export const CONTENT: ToolPageContent = {
  eyebrow: 'Hebrew audio to text',
  h1: 'Hebrew audio to text, right to left and with timestamps',
  lead: 'Turn Hebrew speech from a video, a voice message or a meeting recording into text in Hebrew letters, with a time on every line. Free Hebrew audio to text conversion (המרת אודיו לטקסט), with no login.',
  browserLead:
    'Turn Hebrew speech from a video, a voice message or a meeting recording into text in Hebrew letters, with a time on every line. Free Hebrew audio to text conversion (המרת אודיו לטקסט), with no login, and the file never leaves your device.',
  dropKind: 'video',
  dropNoun: 'Hebrew video or audio',

  whyTitle: 'Hebrew speech to text: a useful draft, not a finished text',
  why: [
    'Hebrew is the main language of Israel and is also used in Jewish communities around the world. People search for תמלול (“transcription”) or Hebrew speech to text when they need a פגישה (meeting), a ראיון (interview), a הרצאה (lecture), a podcast or a הודעה קולית (voice message) from a chat app as text. The uploader here starts with Hebrew chosen under Language.',
    'Hebrew came out harder than most languages in our tests. On clean, read-aloud clips High accuracy still got about 29 words in 100 wrong, and Standard about 39. Treat the result as a draft to correct while you listen, not a text to publish unread.',
  ],

  sections: [
    {
      title: 'Where Hebrew transcripts go wrong',
      bullets: [
        {
          title: 'Small words are glued to the next word.',
          text: 'Hebrew writes “and”, “the”, “in”, “to”, “from” and “that” as one letter at the front of the following word, so a single written word can be a whole phrase. If that letter is misheard, the whole word is wrong, as when Standard lost the “the” on the word for the ocean in the example below. Check the first letter of each word.',
        },
        {
          title: 'No vowel marks.',
          text: 'Everyday Hebrew, such as news, messages and subtitles, is written without vowel marks, and the transcript normally has none either. The same three letters can be read as “book” (sefer) or “barber” (sapar), and a reader picks the right one from the sentence. Some words that sound alike are spelled with different letters, so a word can come out as a real word that does not fit the sentence.',
        },
        {
          title: 'More than one correct spelling.',
          text: 'Many words can be written with extra ו and י letters that show a vowel (the “full” spelling, which most modern text uses) or without them. A spelling that differs from yours is not always a mistake, so choose one style when you edit.',
        },
        {
          title: 'Names do not stand out.',
          text: 'Hebrew has no capital letters, and many Israeli first names are ordinary words (Tal is “dew”, Or is “light”, Shir is “song”), so a name is easy to overlook. Foreign names are spelled by sound in Hebrew letters, and in the example below both models spelled the Sahel region differently from the reference. Check every name.',
        },
        {
          title: 'Numbers, dates and English words.',
          text: 'Numbers use the same digits as English and run left to right inside a right-to-left line, which some players draw in a surprising order. Israeli dates run day, month, year, as in 23.11.2026, and a date spoken in the Hebrew calendar is written as said. English words can come out in Hebrew or Latin letters, so pick one style.',
        },
      ],
    },
    {
      title: 'Careful speech, everyday talk and other languages',
      paragraphs: [
        'Careful speech, such as news, lectures and read-aloud text, is closest to the clips we measured. Ordinary conversation is faster, with slang and people talking over each other, and it will have more mistakes. We did not measure accents.',
        'Israeli speakers often use English words for work and technology, and a conversation can move into Arabic, Russian or Yiddish. Keep Language on Hebrew and expect the other-language parts to be the weakest lines. If a recording keeps changing language, cut it into parts first.',
        'A class on religious texts may quote a Bible verse or an Aramaic line from the Talmud inside a modern talk. Those quotations differ in words and grammar from everyday Hebrew and are likely to need the most correction, so replay them.',
      ],
    },
    {
      title: 'What a Hebrew transcript looks like',
      paragraphs: [
        'This is one of the 20 test clips, a sentence of about 7 seconds that a speaker read aloud. The three lines below show it as it was read, then what Standard wrote and what High accuracy wrote. Both models spelled the Sahel differently from the reference and neither kept the comma after it, but Standard also lost the “the” and one more letter from the word for the ocean.',
      ],
      bullets: [
        {
          title: 'As read aloud.',
          text: 'בצפון האזור תחום על ידי הסאהל, ומדרום וממערב על ידי האוקיינוס האטלנטי',
        },
        {
          title: 'Standard wrote.',
          text: 'בצפון האזור תחום על ידי הסהל ומדרום וממערב על ידי אקיינוס האטלנטי',
        },
        {
          title: 'High accuracy wrote.',
          text: 'בצפון האזור תחום על ידי הסהל ומדרום וממערב על ידי האוקיינוס האטלנטי',
        },
      ],
    },
    {
      title: 'How accurate is Hebrew transcription here?',
      paragraphs: [
        'We tested the two models behind Standard and High accuracy on 20 clean Hebrew clips, people reading sentences aloud. Standard got about 39 words in 100 wrong and High accuracy about 29, roughly a quarter fewer mistakes. In a text of 1,000 words that is about 290 words to fix with High accuracy and about 390 with Standard. Twenty clips is a small test, so take these as a guide, not a promise.',
        'These are not good numbers: even with High accuracy, about three words in ten were wrong on clear speech. Part of the count is spelling: a word is counted wrong when its letters differ from the reference, and a glued-on small word makes one lost letter cost a whole word. Not every counted mistake changes the meaning, but some do.',
        'The clips were recorded on 28 October 2026 on an ordinary computer, and the browser version of each model uses compact number formats, so real results may be slightly worse. We did not measure Hebrew voice messages, phone calls, noisy rooms or Best accuracy, so expect more mistakes there, not fewer. Choose High accuracy; Standard is only for a quick look at a very clear recording.',
      ],
    },
  ],

  howTitle: 'How to convert Hebrew audio to text',
  howToDescription:
    'Add a Hebrew recording, choose High accuracy, press Transcribe, check the first letters of words, names and numbers, and download the transcript.',
  steps: [
    {
      title: 'Add your Hebrew recording',
      text: 'Put the file in the drop box above, or press Choose a file. Phone videos, WhatsApp voice messages and MP3 or M4A recordings all work. The uploader opens with Hebrew chosen under Language.',
    },
    {
      title: 'Choose High accuracy, then press Transcribe',
      text: 'For Hebrew, choose High accuracy, or Best accuracy if you can wait for it. Standard makes many more mistakes and is for a quick look at a clear voice. Then press Transcribe.',
      browser: {
        text: 'For Hebrew, choose High accuracy, or Best accuracy if your device offers it (a choice it cannot run is greyed out, with the reason); each is a larger first-time download. Standard makes many more mistakes and is for a quick look at a clear voice. Then press Transcribe.',
      },
    },
    {
      title: 'Follow the progress',
      text: 'Each line shows up with its time while the file is processed. Enhance audio is switched on by default and evens out quiet speakers.',
      browser: {
        text: 'Each line shows up with its time while the file is processed. Enhance audio is switched on by default and evens out quiet speakers. The first time, your browser also downloads the speech model once and keeps it for later.',
      },
    },
    {
      title: 'Read it with the audio, then download',
      text: 'Start with the lines marked as unsure, then check the first letters of words, names and numbers against the sound, and download TXT, SRT, VTT, Markdown, JSON or PDF.',
    },
  ],

  formatsTitle: 'Files and downloads for Hebrew transcripts',
  formatsIntro:
    'Video and audio files are treated alike, and only the sound is read. The text stays in Hebrew letters, right to left, in every download, saved as UTF-8.',
  uploadTitle: 'Files you can add',
  accepts: ['MP4', 'MP3', 'M4A', 'WAV', 'OPUS', 'OGG', 'MOV', 'WEBM'],
  downloads: [
    { name: 'TXT', use: 'Hebrew text to read, quote and paste' },
    { name: 'SRT', use: 'Hebrew subtitles (כתוביות) for players and editors' },
    { name: 'VTT', use: 'Hebrew subtitles for web video' },
    { name: 'PDF', use: 'a printable transcript' },
    { name: 'Markdown', use: 'text with headings and times' },
    { name: 'JSON', use: 'lines and times for your own tools' },
  ],

  tipsTitle: 'Tips for better Hebrew transcripts',
  tips: [
    {
      title: 'Choose Hebrew yourself.',
      text: 'Auto-detect listens to the opening seconds. A recording that starts with music or a greeting in English can be taken for another language, and Hebrew written down as something else is hard to repair.',
    },
    {
      title: 'Use High accuracy for every Hebrew file that matters.',
      text: 'In our test Standard got about 39 words in 100 wrong and High accuracy about 29. Ten fewer wrong words in every hundred is far less to correct. We did not measure Best accuracy for Hebrew, so try it on a short clip first.',
    },
    {
      title: 'Put names and terms in the vocabulary hint.',
      text: 'Type the names of people, places, firms and technical terms into the Vocabulary hint under More options, spelled the way you want them. The hint gives the recogniser a spelling to follow.',
    },
    {
      title: 'Test right-to-left subtitles in your own player.',
      text: 'Load the SRT or VTT in the player or editor you will use and watch a line that holds a number, a full stop or an English word. Some players put the full stop on the wrong side of a right-to-left line; if yours does, correct it in a subtitle editor.',
      browser: {
        text: 'Load the SRT or VTT in the player or editor you will use and watch a line that holds a number, a full stop or an English word. Some players put the full stop on the wrong side of a right-to-left line; if yours does, correct it in a subtitle editor. For a Hebrew PDF, your browser opens its print window: choose Save as PDF there.',
      },
    },
  ],

  faqs: [
    {
      question: 'Can I convert Hebrew audio to text for free?',
      answer:
        '{limits} There is no sign-up and no daily or monthly quota, so you can transcribe as many Hebrew files as you need.',
      browser: {
        answer:
          'Yes. There is no sign-up, no limit on length and no daily or monthly quota. The recording is transcribed on your own device and is not uploaded, so a long file just takes longer, depending on your phone or computer.',
      },
    },
    {
      question: 'How accurate is Hebrew speech to text?',
      answer:
        'Not very, so plan to correct it. On 20 clean clips, High accuracy got about 29 words in 100 wrong and Standard about 39. Noise, fast talk, names and numbers make it worse, and we have no figure for them. Lines marked as unsure are the place to start.',
    },
    {
      question: 'Why does the Hebrew text have no vowel marks?',
      answer:
        'Because everyday Hebrew is written that way. News, messages and subtitles leave the vowel marks out and readers supply the vowels from the context, and the transcript normally follows the same style. If you need vowel marks, for teaching or for a prayer text, add them afterwards with a tool of your own.',
    },
    {
      question: 'Can I get English text from Hebrew audio?',
      answer:
        'Yes. In More options, set Output to Translate to English. The translation is automatic and we did not measure how good it is for Hebrew, so read it with the audio and check names and numbers before you use it.',
    },
    {
      question: 'Can I make Hebrew subtitles for a video?',
      answer:
        'Yes. Transcribe the video, correct the text, download SRT or VTT and add that file as the subtitles of your video in YouTube Studio or in your editor. The first pass has many mistakes, so correct every line before you publish. The guide to adding subtitles shows each step.',
    },
  ],

  links: [
    {
      label: 'Translate speech to English',
      path: '/translate-audio-to-english',
      note: 'Get an English draft of a Hebrew interview, talk or video, and check it against the audio.',
    },
    {
      label: 'Lecture to text',
      path: '/lecture-to-text',
      note: 'Turn a Hebrew lecture or class recording into text with a time on each line.',
    },
    {
      label: 'How to add subtitles to a video',
      path: '/guides/how-to-add-subtitles-to-a-video',
      note: 'Put the Hebrew SRT or VTT file on a video in YouTube, VLC or an editor.',
    },
    {
      label: 'Whisper accuracy by language',
      path: '/guides/whisper-accuracy-by-language',
      note: 'How the accuracy test works and how other languages scored, to compare with Hebrew at 39 wrong words in 100 on Standard and 29 on High accuracy.',
    },
  ],
};
