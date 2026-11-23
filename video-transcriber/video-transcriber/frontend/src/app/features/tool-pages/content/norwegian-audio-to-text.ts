import { ToolPageContent } from '../tool-page.model';

export const CONTENT: ToolPageContent = {
  eyebrow: 'Norwegian audio to text',
  h1: 'Norwegian audio to text, with æ, ø and å in place',
  lead: 'Turn Norwegian speech from a lecture, a video or a voice message into text that keeps æ, ø and å, with a time on each line. Lyd til tekst på norsk, free and with no login.',
  browserLead:
    'Turn Norwegian speech from a lecture, a video or a voice message into text that keeps æ, ø and å, with a time on each line. Lyd til tekst på norsk, free, with no login, and the file never leaves your device.',
  dropKind: 'video',
  dropNoun: 'Norwegian video or audio',

  whyTitle: 'Norwegian speech to text, and which Norwegian it writes',
  why: [
    'Norwegian is the main language of Norway, which has two official written forms, Bokmål and Nynorsk, and most people write Bokmål. People search for tale til tekst, transkribere lyd or undertekster when they need a forelesning (lecture), a møte (meeting), an intervju (interview), a podcast or a YouTube video as text. This page gives you Norwegian text with a timestamp on every line, and it opens the uploader with Norwegian already chosen under Language.',
    'On clean speech, High accuracy got about 13 words in 100 wrong, which is one word in eight, and Standard got about 29. That makes Norwegian a useful first draft on High accuracy, not one of the easy languages, and Standard only a rough sketch. Every test sentence was Bokmål, read aloud clearly, so the sections below say what to check.',
  ],

  sections: [
    {
      title: 'Letters and spellings to check in Norwegian text',
      bullets: [
        {
          title: 'æ, ø and å.',
          text: 'These three letters come last in the Norwegian alphabet, after z, and a wrong or missing one makes another word: var is was, but vår is spring or our. Some surnames still use the older double a for å, as in Aas next to Ås, so write a name the way its owner does.',
        },
        {
          title: 'Doubled letters.',
          text: 'Norwegian usually shows a short vowel by doubling the consonant after it: tak is a roof and takk is thanks. In speech the only clue is the length of the vowel, so short everyday words are where slips hide.',
        },
        {
          title: 'og and å.',
          text: 'The word og (and) is usually said just like å, the little word that comes before a verb, as in å gå (to walk). Norwegians often mix the two up in writing too, so check every og and å against the audio.',
        },
        {
          title: 'kj, skj and sj.',
          text: 'In most Norwegian speech skj and sj stand for the same sound, so only the word tells you which spelling is right, and some speakers also say the kj sound like the sj sound. Words such as kjemisk (chemical), kjøre (to drive) and sjø (sea) are worth a second look.',
        },
      ],
    },
    {
      title: 'Bokmål, Nynorsk and dialects',
      paragraphs: [
        'Norway has no single spoken standard. Most people talk in the dialect of their home area and write Bokmål or Nynorsk, so a speaker from Bergen, Trondheim or Tromsø can sound very different from one from Oslo while the writing stays the same. We tested only Bokmål read aloud clearly and did not test dialects separately, so a strong dialect may be written less well than our numbers suggest.',
        'Nynorsk is the smaller of the two written forms and has its own spellings, such as eg and ikkje where Bokmål has jeg and ikke. The Language list has one Norwegian choice and no separate Nynorsk one, and we did not measure which written form you get from Nynorsk speech. If you need Nynorsk, read the text for the Bokmål forms and correct them by hand.',
        'Norwegians also mix English words into their talk, above all in technology and business. Check those passages, and put the names and terms of a lecture or meeting into the vocabulary hint under More options.',
      ],
    },
    {
      title: 'Numbers, dates and times in a Norwegian transcript',
      bullets: [
        {
          title: 'Decimals and thousands.',
          text: 'In Norwegian a decimal has a comma (3,5) and thousands are separated by a space (1 000); English does the reverse. A number may come out as digits or as words, so pick one style while you edit.',
        },
        {
          title: 'Milliard and billion.',
          text: 'A milliard is a thousand million, which English calls a billion, and a Norwegian billion is a million million. Check any large sum of money against the audio before you quote it.',
        },
        {
          title: 'Dates.',
          text: 'Dates are written day first with a full stop after the day, as in 23. november 2026 or 23.11.2026, and months and weekdays begin with a small letter.',
        },
        {
          title: 'Clock times.',
          text: 'Halv tre means half past two, not half past three, and a time is often written with a full stop, as in 14.30.',
        },
      ],
    },
    {
      title: 'One Norwegian test clip, and what the numbers mean',
      paragraphs: [
        'We tested the two models behind Standard and High accuracy on 20 clean Norwegian clips, people reading Bokmål sentences aloud. Standard got about 29 words in 100 wrong, nearly three in ten, and High accuracy about 13, so the larger model made less than half as many mistakes. We ran the test in October 2026 on an ordinary computer, and the versions that run in your browser use compact number formats, so your results may be slightly worse. We did not measure voice messages, phone calls, noisy rooms, dialects, Nynorsk or Best accuracy, so treat these numbers as the best case.',
        'Here is one real 10-second clip, with the two qualities side by side. In English it says: “This is called a chemical pH. You can make an indicator by using cabbage juice.” Both models got pH right. Standard got four of the 16 words wrong: it wrote kaldt (cold) for kalt (called), and kemisk and skabe, which are the Danish spellings of kjemisk and skape. High accuracy got one word wrong, the last, where neither model coped with kåljuice, cabbage with the English loan word juice.',
      ],
      bullets: [
        {
          title: 'What was said.',
          text: 'Dette blir kalt for en kjemisk pH. Du kan skape en indikator ved bruk av kåljuice.',
        },
        {
          title: 'Standard wrote.',
          text: 'Dette blir kaldt for en kemisk pH. Du kan skabe en indikator ved bruk av koldljus.',
        },
        {
          title: 'High accuracy wrote.',
          text: 'Dette blir kalt for en kjemisk pH. Du kan skape en indikator ved bruk av kåldjus.',
        },
      ],
    },
  ],

  howTitle: 'How to convert Norwegian audio to text',
  howToDescription:
    'Add a Norwegian recording, choose High accuracy, press Transcribe, check æ, ø, å, og and å and names and download the transcript.',
  steps: [
    {
      title: 'Add your Norwegian recording',
      text: 'Put the file in the drop box above, or press Choose a file. Phone videos, voice messages and MP3 or M4A recordings all work. The uploader opens with Norwegian chosen under Language.',
    },
    {
      title: 'Choose High accuracy, then press Transcribe',
      text: 'Standard got nearly three words in ten wrong in our test, so for text that anyone else will read, choose High accuracy or Best accuracy. They are slower; High accuracy made less than half as many mistakes. Then press Transcribe.',
      browser: {
        text: 'Standard got nearly three words in ten wrong in our test, so for text that anyone else will read, choose High accuracy or Best accuracy, if your device offers them (a choice it cannot run is greyed out, with the reason); each is a larger first-time download. High accuracy made less than half as many mistakes. Then press Transcribe.',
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
      title: 'Check the letters and names, then download',
      text: 'Read the lines marked as unsure, look at æ, ø and å, at og and å, at names and numbers, then download TXT, SRT, VTT, Markdown, JSON or PDF.',
    },
  ],

  formatsTitle: 'Files and downloads for Norwegian transcripts',
  formatsIntro:
    'Whatever the recording format, only its sound is read. TXT, SRT, VTT and Markdown are saved as UTF-8, so æ, ø and å open correctly in current editors and subtitle players, and the PDF draws them too.',
  uploadTitle: 'Files you can add',
  accepts: ['MP4', 'MP3', 'M4A', 'WAV', 'OPUS', 'OGG', 'MOV', 'WEBM'],
  downloads: [
    { name: 'TXT', use: 'Norwegian text to read, edit and paste' },
    { name: 'SRT', use: 'Norwegian subtitles (undertekster) for players and editors' },
    { name: 'VTT', use: 'Norwegian subtitles for web video' },
    { name: 'PDF', use: 'a printable transcript' },
    { name: 'Markdown', use: 'text with headings and times' },
    { name: 'JSON', use: 'lines and times for your own tools' },
  ],

  tipsTitle: 'Tips for better Norwegian transcripts',
  tips: [
    {
      title: 'Pick Norwegian yourself.',
      text: 'This page opens with Norwegian already chosen under Language, so leave it that way. Swedish and Danish are close relatives, and a clip that opens with music or with English may be taken for one of them if the language is left to guess. Even so, in our example the smaller model wrote two Danish spellings, kemisk and skabe, so look for Danish forms in Standard text.',
    },
    {
      title: 'Choose High accuracy for any text you will share.',
      text: 'In our test it made less than half as many mistakes as Standard, about 13 words in 100 against 29. The price is a longer wait, which is worth paying for a report, a web page or subtitles.',
    },
    {
      title: 'Spell names and loan words in the vocabulary hint.',
      text: 'Under More options, list the people, firms, towns and English terms you expect, spelled as you want them, with æ, ø and å. Neither model got kåljuice right in our example, and a word that is in the hint is more often written as you typed it.',
    },
    {
      title: 'Record one voice at a time.',
      text: 'Our numbers are for clear reading aloud. If you can choose, record one person close to the microphone, and read a broad dialect or two people talking at once line by line against the audio.',
    },
  ],

  faqs: [
    {
      question: 'Can I convert Norwegian audio to text for free?',
      answer:
        '{limits} There is no sign-up and no daily or monthly quota, so you can transcribe as many Norwegian recordings as you like.',
      browser: {
        answer:
          'Yes. There is no sign-up, no limit on length and no daily or monthly quota. The recording is transcribed on your own device and is not uploaded, so a long file just takes longer, depending on your phone or computer.',
      },
    },
    {
      question: 'How accurate is Norwegian speech to text?',
      answer:
        'A usable first draft on High accuracy, a rough one on Standard. On 20 clean Bokmål clips, Standard got about 29 words in 100 wrong and High accuracy about 13. Dialects, noise, phone quality and names were not measured and are likely to make it worse.',
    },
    {
      question: 'Does it write Bokmål or Nynorsk?',
      answer:
        'We tested Bokmål only, and the sentences we compared against were Bokmål. The Language list has one Norwegian choice and no separate Nynorsk one, and we did not measure Nynorsk, so if you need it, check forms such as eg, ikkje and kva and correct them in the editor.',
    },
    {
      question: 'Does the text keep æ, ø and å?',
      answer:
        'Yes, the transcript uses them, and the text downloads are saved as UTF-8. The risk is the choice between similar words, such as var and vår or og and å, which changes the meaning, so check those against the audio.',
    },
    {
      question: 'Can I get English text from Norwegian audio?',
      answer:
        'Yes. In More options, set Output to Translate to English. The translation is automatic and we did not measure it for Norwegian, so read it before you use it, especially for names and numbers.',
    },
  ],

  links: [
    {
      label: 'Translate speech to English',
      path: '/translate-audio-to-english',
      note: 'Get an English draft of a Norwegian lecture, interview or meeting.',
    },
    {
      label: 'Lecture to text',
      path: '/lecture-to-text',
      note: 'Turn a long Norwegian forelesning into searchable text with timestamps.',
    },
    {
      label: 'How to add subtitles to a video',
      path: '/guides/how-to-add-subtitles-to-a-video',
      note: 'Put the Norwegian SRT or VTT file on a video in YouTube, VLC or an editor.',
    },
    {
      label: 'Whisper accuracy by language',
      path: '/guides/whisper-accuracy-by-language',
      note: 'How we run the accuracy tests behind the Norwegian numbers on this page, with results for other languages.',
    },
  ],
};
