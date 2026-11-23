import { ToolPageContent } from '../tool-page.model';

export const CONTENT: ToolPageContent = {
  eyebrow: 'Swedish audio to text',
  h1: 'Swedish audio to text, with å, ä, ö and compound words',
  lead: 'Turn Swedish speech from a video, a meeting or a voice message into text with å, ä and ö in place and a time on each line. Ljud till text på svenska, free and with no login.',
  browserLead:
    'Turn Swedish speech from a video, a meeting or a voice message into text with å, ä and ö in place and a time on each line. Ljud till text på svenska, free, with no login, and the file never leaves your device.',
  dropKind: 'video',
  dropNoun: 'Swedish video or audio',

  whyTitle: 'Swedish speech to text for lectures, meetings and videos',
  why: [
    'Swedish is the main language of Sweden and one of the two national languages of Finland, where it is the first language of a minority and the only official language of the Åland Islands. People search for tal till text, transkribera ljud or undertexter when they need a föreläsning (lecture), a möte (meeting), an intervju (interview), a podcast, a YouTube video or a röstmeddelande (voice message) as text. This page gives you Swedish text with a timestamp on every line, and it opens the uploader with Swedish already chosen under Language.',
    'Among the languages we measured, Swedish is one of the easier ones: on clean speech the larger model got about 8 words in 100 wrong. That is a good start, not a finished transcript. Swedish builds long words out of short ones, and people clip many small words when they talk, so the sections below say what to check and what the numbers mean.',
  ],

  sections: [
    {
      title: 'Letters and words to check in Swedish text',
      bullets: [
        {
          title: 'å, ä and ö.',
          text: 'These are three separate letters at the end of the Swedish alphabet, not an a or an o with decoration, so a missing dot or ring makes another word: här is here and har is has, får is gets and far is father. Check short words and names against the audio.',
        },
        {
          title: 'Compound words.',
          text: 'Swedish writes a compound as one word, such as rödkålssaft (red cabbage juice) or Falklandspundet (the Falkland pound). A recogniser can split one in two or lose a letter, and the example below shows both. Writing a compound as two words is called särskrivning, a well-known spelling mistake that can change the meaning, so search for split forms when you proofread.',
        },
        {
          title: 'Letters said aloud.',
          text: 'When a speaker says the letters of an abbreviation, such as pH, the recogniser has to guess which letters they are. Both models wrote PO for pH in the example below, so check every abbreviation, formula and product code.',
        },
        {
          title: 'Names and spellings.',
          text: 'The same name can be spelled Andersson or Anderson, Eriksson or Erikson, and the sound does not say which. Put the spelling you want into the vocabulary hint.',
        },
      ],
    },
    {
      title: 'Accents and everyday Swedish speech',
      paragraphs: [
        'Clear standard Swedish, as heard in news, lectures and many podcasts, is the case our numbers describe best. Accents from Skåne in the south, from Gothenburg on the west coast and from the north change the sound but not the spelling. Finland-Swedish has its own melody and pronunciation and some words of its own. It is essentially the same written language, but our test did not separate accents, so check it more carefully.',
        'Everyday speech is shorter than writing. Och is often said as å, jag as ja, and both de and dem sound like dom, so the recogniser has to pick the written form from the context, and de and dem can be swapped. Swedes also mix English words into their speech, above all in technology and business. Keep the language on Swedish and check the English passages, because a model told to expect Swedish can write them wrongly.',
        'For the names and terms of a lecture or meeting, use the vocabulary hint under More options, spelled the way you want them to appear.',
      ],
    },
    {
      title: 'Numbers, dates and times in a Swedish transcript',
      bullets: [
        {
          title: 'Decimals and thousands.',
          text: 'Swedish writes a comma for decimals (3,5) and a space between thousands (1 000), where English uses a point and a comma. The transcript may show a number as digits or as words, so make the style consistent when you edit.',
        },
        {
          title: 'Miljard is not miljon.',
          text: 'A miljon is a million, but a miljard is a thousand million (a billion in English) and a biljon is a million million. Check large sums of money and large populations against the audio.',
        },
        {
          title: 'Dates.',
          text: 'People say den 23 november, day first, and months and weekdays are written with a small letter. Written dates are often in the form 2026-11-23, so decide which style you want before you edit.',
        },
        {
          title: 'Half past.',
          text: 'In Swedish halv tre means half past two, not half past three. If the text shows 3.30 where the speaker said halv tre, correct it with the audio.',
        },
      ],
    },
    {
      title: 'What the Swedish output looks like, and how accurate it is',
      paragraphs: [
        'We tested the two models behind Standard and High accuracy on 20 clean Swedish clips, people reading sentences aloud. Standard got about 16 words in 100 wrong and High accuracy about 8, so the larger model made about half as many mistakes. We ran the test in October 2026 on an ordinary computer, and the versions that run in your browser use compact number formats, so your results may be slightly worse. We did not measure voice messages, phone calls, noisy rooms or Best accuracy, so treat these numbers as the best case.',
        'Here is one real 6-second clip, with the two qualities side by side. In English it says: “This is called the pH value of a chemical. You can make an indicator with red cabbage juice.” Both models wrote PO for pH. Standard wrote the plural kemikalier and lost a letter in rödkålssaft; High accuracy got kemikalie right but wrote röd kolsaft, which splits the compound and puts kol where the word has kål.',
      ],
      bullets: [
        {
          title: 'What was said.',
          text: 'Detta kallas pH-värde för en kemikalie. Du kan göra en indikator med rödkålssaft.',
        },
        {
          title: 'Standard wrote.',
          text: 'Detta kallas PO-värde för en kemikalier. Du kan göra en indikator med rödkålsaft.',
        },
        {
          title: 'High accuracy wrote.',
          text: 'Detta kallas PO-värdet för en kemikalie. Du kan göra en indikator med röd kolsaft.',
        },
      ],
    },
  ],

  howTitle: 'How to convert Swedish audio to text',
  howToDescription:
    'Add a Swedish recording, choose the quality, press Transcribe, check å, ä, ö, compound words and names and download the transcript.',
  steps: [
    {
      title: 'Add your Swedish recording',
      text: 'Put the file in the drop box above, or press Choose a file. Phone videos, voice messages and MP3 or M4A recordings all work. The uploader opens with Swedish chosen under Language.',
    },
    {
      title: 'Choose the quality, then press Transcribe',
      text: 'Standard is the lighter choice for a clear voice that you will proofread anyway. For anything you will publish, High accuracy is slower and made about half as many mistakes in our test. Then press Transcribe.',
      browser: {
        text: 'Standard is the lighter choice for a clear voice that you will proofread anyway. For anything you will publish, High accuracy is slower and made about half as many mistakes in our test, if your device offers it (a choice it cannot run is greyed out, with the reason); it is a larger first-time download. Then press Transcribe.',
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
      title: 'Check the letters and long words, then download',
      text: 'Read the lines marked as unsure, look at å, ä and ö, at compound words, abbreviations, names and numbers, then download TXT, SRT, VTT, Markdown, JSON or PDF.',
    },
  ],

  formatsTitle: 'Files and downloads for Swedish transcripts',
  formatsIntro:
    'Whatever the recording format, only its sound is read. The letters å, ä and ö are kept in every download, saved as UTF-8, so they open correctly in current editors and subtitle players.',
  uploadTitle: 'Files you can add',
  accepts: ['MP4', 'MP3', 'M4A', 'WAV', 'OPUS', 'OGG', 'MOV', 'WEBM'],
  downloads: [
    { name: 'TXT', use: 'Swedish text for minutes, essays and notes' },
    { name: 'SRT', use: 'Swedish subtitles (undertexter) for players and editors' },
    { name: 'VTT', use: 'Swedish subtitles for web video' },
    { name: 'PDF', use: 'a printable transcript' },
    { name: 'Markdown', use: 'text with headings and times' },
    { name: 'JSON', use: 'lines and times for your own tools' },
  ],

  tipsTitle: 'Tips for better Swedish transcripts',
  tips: [
    {
      title: 'Lock the language to Swedish.',
      text: 'Auto-detect decides from the start of the file. A recording that opens with English or with music may be taken for another language, and Norwegian and Danish are close relatives. Choosing Swedish under Language avoids that.',
    },
    {
      title: 'Pick High accuracy for anything you will publish.',
      text: 'In our test it made about half as many mistakes as Standard, 8 words in 100 against 16. It is slower, but worth it for a website, a report or subtitles.',
    },
    {
      title: 'Put compounds and names in the vocabulary hint.',
      text: 'Under More options, list the long words, surnames, firms and place names you expect, spelled as you want them. A compound that is in the hint is more likely to be written as one word.',
    },
    {
      title: 'Read the subtitle lines before you export.',
      text: 'Swedish words can be long, and a subtitle line may wrap at an awkward place. Check each line in your player and shorten it in the editor if it does not fit.',
    },
  ],

  faqs: [
    {
      question: 'Can I convert Swedish audio to text for free?',
      answer:
        '{limits} There is no sign-up and no daily or monthly quota, so you can transcribe as many Swedish recordings as you like.',
      browser: {
        answer:
          'Yes. There is no sign-up, no limit on length and no daily or monthly quota. The recording is transcribed on your own device and is not uploaded, so a long file just takes longer, depending on your phone or computer.',
      },
    },
    {
      question: 'How accurate is Swedish speech to text?',
      answer:
        'Better than for many languages. On 20 clean clips, Standard got about 16 words in 100 wrong and High accuracy about 8. We did not measure noisy or phone-quality Swedish, so check names, numbers and abbreviations first.',
    },
    {
      question: 'Are Swedish compound words written correctly?',
      answer:
        'Not always. A recogniser can split a compound in two or lose a letter, as in our example, where rödkålssaft became röd kolsaft. Put the important ones in the vocabulary hint before you start, and search for split forms afterwards.',
    },
    {
      question: 'Does it understand Finland-Swedish?',
      answer:
        'It is written Swedish, so the text is in the same language, but we did not test Finland-Swedish speech separately. Its pronunciation differs from the Swedish of Sweden, so check the result carefully and put names and unusual words in the vocabulary hint.',
    },
    {
      question: 'Can I get English text from Swedish audio?',
      answer:
        'Yes. In More options, set Output to Translate to English and choose Standard or Best accuracy, because High accuracy was not trained to translate and may give you the Swedish text back. The translation is automatic and we did not measure it for Swedish, so read it before you use it, especially for names and numbers.',
    },
  ],

  links: [
    {
      label: 'Translate speech to English',
      path: '/translate-audio-to-english',
      note: 'Get an English draft of a Swedish lecture, interview or meeting.',
    },
    {
      label: 'Lecture to text',
      path: '/lecture-to-text',
      note: 'Turn a long Swedish föreläsning into searchable text with timestamps.',
    },
    {
      label: 'How to add subtitles to a video',
      path: '/guides/how-to-add-subtitles-to-a-video',
      note: 'Put the Swedish SRT or VTT file on a video in YouTube, VLC or an editor.',
    },
    {
      label: 'Whisper accuracy by language',
      path: '/guides/whisper-accuracy-by-language',
      note: 'How we run the accuracy tests behind the Swedish numbers on this page, with results for 16 other languages.',
    },
  ],
};
