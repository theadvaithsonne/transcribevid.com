import { ToolPageContent } from '../tool-page.model';

export const CONTENT: ToolPageContent = {
  eyebrow: 'Greek audio to text',
  h1: 'Greek audio to text, with the accents in place',
  lead: 'Turn Greek speech from a video, a voice message or a lecture into Greek text with its accents and a time on each line. Μετατροπή ήχου σε κείμενο, free and with no login.',
  browserLead:
    'Turn Greek speech from a video, a voice message or a lecture into Greek text with its accents and a time on each line. Μετατροπή ήχου σε κείμενο, free, with no login, and the file never leaves your device.',
  dropKind: 'video',
  dropNoun: 'Greek video or audio',

  whyTitle: 'Greek speech to text, written in Greek letters',
  why: [
    'Greek is the language of Greece and Cyprus and of Greek communities abroad. People search for απομαγνητοφώνηση (transcribing a recording), Greek speech to text or Greek video to text when they need a διάλεξη (lecture), a συνέντευξη (interview), a σύσκεψη (meeting), a podcast or a Viber or WhatsApp voice message as text. This page gives you Greek text with a timestamp on every line, and it opens the uploader with Greek already chosen under Language.',
    'For Greek, the quality you choose changes the result a great deal. On clean speech, Standard got about 33 words in 100 wrong and High accuracy about 11, so for anything you plan to use, choose High accuracy.',
  ],

  sections: [
    {
      title: 'Accents, spellings and letters to check',
      bullets: [
        {
          title: 'One accent, and one-syllable words.',
          text: 'Modern Greek marks the stressed vowel with a single accent, the tonos, and the transcript writes it. A few one-syllable words carry an accent only to tell them apart: ή (or) and η (the), πού (where) and που (that, who), πώς (how) and πως (that). They sound much alike, so the recogniser has to judge from the sentence.',
        },
        {
          title: 'Vowels that sound alike.',
          text: 'Greek keeps its historical spelling while the pronunciation has moved on. The “ee” sound is written η, ι, υ, ει, οι or υι, the “e” sound ε or αι, and the “o” sound ο or ω. The recogniser hears the sound and must pick the spelling, so a wrong vowel letter in a rarer word is a slip to look for.',
        },
        {
          title: 'Final sigma and final ν.',
          text: 'Greek writes σ inside a word and ς at its end, and the transcript does the same. The ν of την and στην stays before a vowel and before κ, π, τ, ξ, ψ, γκ, μπ and ντ, and is dropped before other consonants: την Αθήνα and την Πάτρα, but τη Θεσσαλονίκη and τη Λάρισα. In our example below, Standard wrote στην νότια where στη νότια is correct.',
        },
        {
          title: 'Greek letters that look like Latin ones.',
          text: 'Many Greek capitals, among them Α, Ε, Ι, Κ, Μ, Ν, Ο, Ρ, Τ and Χ, look the same as Latin letters, and so does the lower-case ο. In our test the reference wrote Μ16 with a Greek Μ and both models wrote a Latin M. You cannot see the difference, but a search can.',
        },
        {
          title: 'Question marks, numbers and dates.',
          text: 'A Greek question ends with ;, which looks like an English semicolon and is not a typing error. Greece writes a decimal comma and a full stop between thousands, as in 3,5 and 1.250, and dates as day, month, year. Numbers can come out as digits or as words, so check them against the audio.',
        },
      ],
    },
    {
      title: 'Greek recordings, dialects and older Greek',
      paragraphs: [
        'This page is about Modern Greek, the Greek of the news and of most video. Everyday speech in Cyprus is Cypriot Greek, which differs from standard Greek in sound and in words, and Crete and other regions have accents of their own. Our clips were not sorted by accent, so we have no number for any of them. Expect more mistakes, and keep Language on Greek.',
        'Older Greek is a different matter. Ancient Greek, and the formal Katharevousa used in official writing until the 1970s, are not what the speech models are set up for, and we did not test them. A church service or a reading from the Greek New Testament contains forms that today’s Greek does not use, so treat the output as a rough guide at best.',
        'Greek changes the ending of a name with its place in the sentence, so one surname turns up as Παπαδόπουλος, Παπαδόπουλου or Παπαδόπουλο, and a woman’s surname normally appears in another form, Παπαδοπούλου. Put the plain form of each name into the vocabulary hint under More options, spelled the way you want it to appear. That can help the name come out right; the ending is for you to check.',
      ],
    },
    {
      title: 'How accurate is Greek transcription here?',
      paragraphs: [
        'We tested the two models behind Standard and High accuracy on 20 clean Greek clips, people reading sentences aloud, in October 2026 on an ordinary computer. Standard got about 33 words in 100 wrong and High accuracy about 11, about a third as many. Twenty clips is a small test, and the browser version of each model uses compact number formats, so real results may be slightly worse.',
        'Part of the count is spelling rather than hearing: a wrong vowel letter, a missing small word or a foreign name written in Greek letters where the reference has Latin ones all count as wrong words. Read 11 in 100 as a good draft that needs one careful read, and 33 in 100 as a rough one.',
        'We did not test Greek on phone-quality audio, so we have no number for a voice message or a call. In the 16 languages we did test that way, High accuracy usually lost only one or two points and Standard lost more, so for a voice message the larger model is the safer choice.',
      ],
    },
    {
      title: 'One Greek sentence, as each quality wrote it',
      paragraphs: [
        'This is one of the 20 test clips, a sentence of about eight seconds read aloud. Capital letters and punctuation do not count, and counted that way Standard differs from the reference in four words and High accuracy in two. Look at how Sahel is written, at the small word ο before Ατλαντικός, at στη against στην and at the ending of βόρεια.',
      ],
      bullets: [
        { title: 'What was said.', text: 'Το μέρος περικλείεται βόρεια από το Sahel, ενώ ο Ατλαντικός την περιφράζει στη νότια και δυτική πλευρά του τόπου.' },
        { title: 'What Standard wrote.', text: 'Το μέρος περικλείεται βόρεια από το σάχερ ενώ ατλαντικός την περιφράζει στην νότια και η δυτική πλευρά του τόπου.' },
        { title: 'What High accuracy wrote.', text: 'Το μέρος περικλείεται βόρειο από το Σάχερ ενώ ο Ατλαντικός την περιφράζει στη νότια και δυτική πλευρά του τόπου.' },
      ],
    },
  ],

  howTitle: 'How to convert Greek audio to text',
  howToDescription:
    'Add a Greek recording, choose High accuracy, press Transcribe, check the accents, names and numbers and download the transcript.',
  steps: [
    {
      title: 'Add your Greek recording',
      text: 'Put the file in the drop box above, or press Choose a file. Phone videos, Viber or WhatsApp voice messages and MP3 or M4A recordings all work. The uploader opens with Greek chosen under Language.',
    },
    {
      title: 'Choose High accuracy, then press Transcribe',
      text: 'For Greek, choose High accuracy rather than Standard. It is slower, and in our test it made about a third as many mistakes. Best accuracy is also offered for Greek; we did not measure it. Then press Transcribe.',
      browser: {
        text: 'For Greek, choose High accuracy rather than Standard, if your device offers it (a choice it cannot run is greyed out, with the reason). It is slower and a larger first-time download; in our test it made about a third as many mistakes. Best accuracy is also offered for Greek; we did not measure it. Then press Transcribe.',
      },
    },
    {
      title: 'Follow the progress',
      text: 'Lines appear with their times as the file is processed. Enhance audio is on by default.',
      browser: {
        text: 'Lines appear with their times as the file is processed. Enhance audio is on by default and evens out quiet speakers. The first time, your browser also downloads the speech model, once, and keeps it for later.',
      },
    },
    {
      title: 'Check the accents, names and numbers, then download',
      text: 'Read the lines marked as unsure, look at accents, at names with their endings and at numbers, then download TXT, SRT, VTT, Markdown, JSON or PDF.',
    },
  ],

  formatsTitle: 'Files and downloads for Greek transcripts',
  formatsIntro:
    'Whatever the recording format, only its sound is read. Greek letters and accents are kept in every download, saved as UTF-8.',
  uploadTitle: 'Files you can add',
  accepts: ['MP4', 'MP3', 'M4A', 'WAV', 'OPUS', 'OGG', 'MOV', 'WEBM'],
  downloads: [
    { name: 'TXT', use: 'Greek text to read, quote and paste' },
    { name: 'SRT', use: 'Greek subtitles (υπότιτλοι) for players and editors' },
    { name: 'VTT', use: 'Greek subtitles for web video' },
    { name: 'PDF', use: 'a printable transcript' },
    { name: 'Markdown', use: 'text with headings and times' },
    { name: 'JSON', use: 'lines and times for your own tools' },
  ],

  tipsTitle: 'Tips for better Greek transcripts',
  tips: [
    {
      title: 'Pick High accuracy for Greek.',
      text: 'This is the setting that matters most: in our test the smaller model made about three times as many mistakes. Standard suits a quick look at one clear voice.',
    },
    {
      title: 'Choose Greek by hand.',
      text: 'Auto-detect decides from the start of the file, so a recording that opens with music or an English announcement can be taken for another language. Setting Greek avoids that.',
    },
    {
      title: 'Give the hint the plain form of each name.',
      text: 'Enter Παπαδόπουλος rather than a form with another ending, and write brands as you want to see them, in Greek or Latin letters. Then check the endings in the text.',
    },
    {
      title: 'Search the text before you publish it.',
      text: 'Look up a few key words. If one that is plainly there is not found, a letter in it may be a lookalike from the other alphabet, as in the M16 of our test; retype it.',
    },
  ],

  faqs: [
    {
      question: 'Can I convert Greek audio to text for free?',
      answer:
        '{limits} There is no sign-up and no daily or monthly quota, so you can transcribe as many Greek recordings as you like.',
      browser: {
        answer:
          'Yes. There is no sign-up, no limit on length and no daily or monthly quota. The recording is transcribed on your own device and is not uploaded, so a long Greek file simply takes longer, depending on your phone or computer.',
      },
    },
    {
      question: 'How accurate is Greek speech to text?',
      answer:
        'It depends on the quality you choose. On 20 clean clips, Standard got about 33 words in 100 wrong and High accuracy about 11. Dialect, noise, names and numbers make it worse.',
    },
    {
      question: 'Does it write the accents and the final sigma correctly?',
      answer:
        'In our test clips it did. What goes wrong is the choice of vowel letter or small word, so check pairs such as ή and η or πού and που against the sentence.',
    },
    {
      question: 'Can it transcribe Cypriot Greek or Ancient Greek?',
      answer:
        'The Greek option is for Modern Greek. Choose Greek for Cypriot speech and expect more mistakes; we did not measure it. We would not expect a reliable text from Ancient Greek or Katharevousa.',
    },
    {
      question: 'Can I get English text from Greek audio?',
      answer:
        'Yes. In More options, set Output to Translate to English, and choose Standard or Best accuracy for it: High accuracy uses a model that was not trained to translate. The translation is automatic and we did not measure it for Greek, so read it before you use it.',
    },
  ],

  links: [
    {
      label: 'Translate speech to English',
      path: '/translate-audio-to-english',
      note: 'Get an English draft of a Greek interview, lecture or video.',
    },
    {
      label: 'Lecture to text',
      path: '/lecture-to-text',
      note: 'Turn a long Greek διάλεξη into searchable text with timestamps.',
    },
    {
      label: 'How to add subtitles to a video',
      path: '/guides/how-to-add-subtitles-to-a-video',
      note: 'Put the Greek SRT or VTT file on a video in YouTube, VLC or an editor.',
    },
    {
      label: 'Whisper accuracy by language',
      path: '/guides/whisper-accuracy-by-language',
      note: 'Greek measured on 20 test clips: about 33 wrong words in 100 on Standard and about 11 on High accuracy.',
    },
  ],
};
