import { ToolPageContent } from '../tool-page.model';

export const CONTENT: ToolPageContent = {
  eyebrow: 'Hungarian audio to text',
  h1: 'Hungarian audio to text, with ő, ű and long word endings',
  lead: 'Turn Hungarian speech from a video, a voice message or a recording into text with every accent in place and a time on each line. Hang szöveggé alakítása, free and with no login.',
  browserLead:
    'Turn Hungarian speech from a video, a voice message or a recording into text with every accent in place and a time on each line. Hang szöveggé alakítása, free, with no login, and the file never leaves your device.',
  dropKind: 'video',
  dropNoun: 'Hungarian video or audio',

  whyTitle: 'Hungarian speech to text, where one accent changes the word',
  why: [
    'Hungarian is spoken by about 13 million people, most of them in Hungary, and by large communities in neighbouring countries. People search for hangfelvétel átírása (transcribing a recording) or beszédfelismerés (speech recognition) when they need an előadás (lecture), a megbeszélés (meeting), an interjú (interview) or a hangüzenet (voice message) as text. This page gives you Hungarian text with a timestamp on every line.',
    'Hungarian is one of the harder European languages we measured. In our test the smaller model, Standard, got about 39 words in 100 wrong, close to two in five, and the larger one, High accuracy, about 18. So choose High accuracy, and treat the result as a draft that you correct while you listen, not as finished text.',
  ],

  sections: [
    {
      title: 'Accents, endings and names to check in Hungarian text',
      bullets: [
        {
          title: 'Long and short vowels.',
          text: 'Every Hungarian vowel has a short and a long form (a and á, e and é, i and í, o and ó, ö and ő, u and ú, ü and ű), and length changes the word: kerek is round and kérek is I ask for. It is also where the models slip: in one test clip High accuracy wrote bírkózó, with a long í, for birkózó (wrestler).',
        },
        {
          title: 'The letters ő and ű.',
          text: 'They carry a double acute accent, not the tilde of õ or the circumflex of û. Old programs that use a Western European character set have no ő or ű and show õ and û instead. Our downloads are UTF-8, which has both, so if you see õ or û, open the file as UTF-8.',
        },
        {
          title: 'Doubled consonants, ly and j.',
          text: 'A doubled consonant changes the word as vowel length does: hal (fish) and hall (hears) differ only by the doubled l, and so do szál (thread) and száll (flies). And ly and j are the same sound, so hely (place) and tej (milk) rhyme: the ear cannot tell the spelling, only knowing the word can.',
        },
        {
          title: 'Endings and long words.',
          text: 'Endings follow the vowels of the word: házban (in a house) but kertben (in a garden), and házhoz, kerthez, földhöz (to the house, the garden, the ground). Endings stack and words join into compounds, so one word can be a whole English phrase: vasútállomás is a railway station. In one clip, vált veszélyeztetetté (became endangered) came out as váltve sziasztotté even on High accuracy.',
        },
        {
          title: 'Names and places.',
          text: 'Hungarian puts the family name first: the name English writes as János Kovács is Kovács János in Hungarian text. A speaker who switches to English may use the other order, so check which one a name has. Towns outside Hungary also have Hungarian names, such as Kolozsvár for Cluj-Napoca and Újvidék for Novi Sad.',
        },
        {
          title: 'Numbers, dates and times.',
          text: 'A date has the year first, as 2026. november 23., with months and weekdays in small letters. Decimals take a comma (3,5) and thousands a space (12 000). Spoken times can mislead: fél három is half past two, not half past three. Check every figure.',
        },
      ],
    },
    {
      title: 'Hungarian in Hungary and beyond: recordings and speech styles',
      paragraphs: [
        'Standard Hungarian, close to the speech of Budapest, is what the news, lectures and most podcasts use, and the spelling is the same everywhere. Regional speech changes sounds and sometimes words, and where Hungarian is a minority language, in Romania or Slovakia for example, a recording can carry names and words from the local language. Check those passages.',
        'Everyday talk sits further from the page than a lecture does: people shorten words, run them together and end with ugye (right?), which one of our test clips shows being dropped.',
      ],
    },
    {
      title: 'How accurate is Hungarian transcription here?',
      paragraphs: [
        'We tested the two models behind Standard and High accuracy on 20 clean Hungarian clips, people reading sentences aloud. Standard got about 39 words in 100 wrong and High accuracy about 18, roughly one in six, so the larger model made less than half as many mistakes. A wrong ending or a wrong vowel length makes a word wrong even when most of it is right.',
        'At 39 in 100, Standard is not worth choosing for text you want to use, because about two words in five need correcting. High accuracy gives a usable first draft of clear speech, but about one word in six is still wrong, so read it against the audio before you publish, quote or subtitle anything.',
        'Three limits. The clips were sentences read in a quiet place, so everyday talk, dialect and overlapping speakers will do worse. We did not run the phone-quality test for Hungarian, and Best accuracy is not part of this test. The browser version of each model uses compact number formats, which can cost a little accuracy, so real results may be slightly worse.',
      ],
    },
    {
      title: 'A Hungarian sentence as Standard and High accuracy wrote it',
      paragraphs: [
        'One real clip from our test, about 6 seconds long. It means roughly: this seems reasonable, because you cannot feel the Earth turning, right? In the Standard line ésszerűnek (reasonable) became two words, így szerünyek, with a short ü where the word has a long ű, and the closing ugye is missing: three mistakes in twelve words. High accuracy keeps the word whole and the ugye. It wrote észszerűnek, the form the official spelling rules have prescribed since 2015, but the reference text of our test has the older ésszerűnek, so the test counted one wrong word: a change of spelling rule counts as a mistake in our figures. Read even High accuracy through, and decide which spelling you need.',
      ],
      bullets: [
        {
          title: 'What was said.',
          text: 'Ez ésszerűnek tűnik, mert azt nem érezni, hogy a Föld forog, ugye?',
        },
        {
          title: 'What Standard wrote.',
          text: 'Ez így szerünyek tűnik, mert azt nem érezni, hogy a föld forog.',
        },
        {
          title: 'What High accuracy wrote.',
          text: 'Ez észszerűnek tűnik, mert azt nem érezni, hogy a Föld forog, ugye?',
        },
      ],
    },
  ],

  howTitle: 'How to convert Hungarian audio to text',
  howToDescription:
    'Add a Hungarian recording, choose High accuracy, press Transcribe, check the accents, endings and names and download the transcript.',
  steps: [
    {
      title: 'Add your Hungarian recording',
      text: 'Put the file in the drop box above, or press Choose a file. Phone videos, voice messages and MP3 or M4A recordings all work. The uploader opens with Hungarian chosen under Language.',
    },
    {
      title: 'Choose High accuracy, then press Transcribe',
      text: 'For Hungarian, High accuracy is the better choice: in our test it made less than half as many mistakes as Standard. Standard is lighter, but only for a rough look. Then press Transcribe.',
      browser: {
        text: 'For Hungarian, High accuracy is the better choice: in our test it made less than half as many mistakes as Standard. Standard is lighter, but only for a rough look. A choice your device cannot run is greyed out, with the reason, and each larger one is a bigger first-time download. Then press Transcribe.',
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
      title: 'Check the accents, endings and names, then download',
      text: 'Read the lines marked as unsure, look at long and short vowels, at ő and ű, at endings on names and at numbers, then download TXT, SRT, VTT, Markdown, JSON or PDF.',
    },
  ],

  formatsTitle: 'Files and downloads for Hungarian transcripts',
  formatsIntro:
    'Whatever the recording format, only its sound is read. Every Hungarian letter, including á, é, í, ó, ö, ő, ú, ü and ű, is kept in every download, saved as UTF-8.',
  uploadTitle: 'Files you can add',
  accepts: ['MP4', 'MP3', 'M4A', 'WAV', 'OPUS', 'OGG', 'MOV', 'WEBM'],
  downloads: [
    { name: 'TXT', use: 'Hungarian text to read, quote and paste' },
    { name: 'SRT', use: 'Hungarian subtitles (felirat) for players and editors' },
    { name: 'VTT', use: 'Hungarian subtitles for web video' },
    { name: 'PDF', use: 'a printable transcript' },
    { name: 'Markdown', use: 'text with headings and times' },
    { name: 'JSON', use: 'lines and times for your own tools' },
  ],

  tipsTitle: 'Tips for better Hungarian transcripts',
  tips: [
    {
      title: 'Set Hungarian by hand.',
      text: 'Auto-detect decides from the start of the file. A video that opens with music or a line in English can be taken for another language. Setting Hungarian takes that risk away.',
    },
    {
      title: 'Listen for vowel length as you read.',
      text: 'In two of the three sample clips we read closely, a model got a vowel length wrong. Read each line with the audio playing and fix í, ó, ő, ú and ű wherever the sound is long.',
    },
    {
      title: 'Put the plain form of each name in the vocabulary hint.',
      text: 'Plain names such as Debrecen or Szeged are easier when they are in the hint under More options. Check forms with endings, such as Debrecenben and Szegeden, yourself.',
    },
    {
      title: 'Test subtitles with your longest words.',
      text: 'A Hungarian word can run past 15 characters, so a line that fits in English may not fit here. Load the SRT in your player and check that nothing is cut off.',
    },
  ],

  faqs: [
    {
      question: 'Can I convert Hungarian audio to text for free?',
      answer:
        '{limits} There is no sign-up and no daily or monthly quota, so you can transcribe as many Hungarian recordings as you like.',
      browser: {
        answer:
          'Yes. There is no sign-up, no limit on length and no daily or monthly quota. The recording is transcribed on your own device and is not uploaded, so a long file just takes longer, depending on your phone or computer.',
      },
    },
    {
      question: 'How accurate is Hungarian speech to text?',
      answer:
        'Usable as a draft on High accuracy, weak on Standard. On 20 clean clips, Standard got about 39 words in 100 wrong and High accuracy about 18. Noise and dialect make it worse, and endings, vowel length, names and numbers need the most checking.',
    },
    {
      question: 'Does it write ő and ű, and long Hungarian words, correctly?',
      answer:
        'The letters are in the transcript and in every download. What goes wrong is length and endings: in our sample clips one model wrote bírkózó for birkózó, another wrote szerünyek with a short ü, and High accuracy turned veszélyeztetetté into sziasztotté. Check important lines against the audio.',
    },
    {
      question: 'Can I get English text from Hungarian audio?',
      answer:
        'Yes. Under More options, set Output to Translate to English. It is an automatic translation and we did not measure how good it is for Hungarian, so read it before you rely on it, above all names and numbers.',
    },
    {
      question: 'Can I make Hungarian subtitles for a video?',
      answer:
        'Yes. Transcribe the video, correct the text, then download SRT or VTT and add the file as the subtitles of your video in YouTube Studio or in your editor. Check that each line fits on the screen before you export.',
    },
  ],

  links: [
    {
      label: 'Translate speech to English',
      path: '/translate-audio-to-english',
      note: 'Get an English draft of a Hungarian talk, interview or meeting.',
    },
    {
      label: 'Interview transcription',
      path: '/interview-transcription',
      note: 'Turn a Hungarian interjú into text with a time on each line, ready to check against the audio.',
    },
    {
      label: 'How to add subtitles to a video',
      path: '/guides/how-to-add-subtitles-to-a-video',
      note: 'Put the Hungarian SRT or VTT file on a video in YouTube, VLC or an editor.',
    },
    {
      label: 'Whisper accuracy by language',
      path: '/guides/whisper-accuracy-by-language',
      note: 'How the test behind the Hungarian numbers on this page was run, and how 16 other languages did.',
    },
  ],
};
