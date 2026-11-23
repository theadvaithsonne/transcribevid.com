import { ToolPageContent } from '../tool-page.model';

export const CONTENT: ToolPageContent = {
  eyebrow: 'Marathi audio to text',
  h1: 'Marathi audio to text: honest limits, with the numbers',
  lead: 'Turn Marathi speech from a video, a voice note or a recording into Devanagari text (ऑडिओचे मजकुरात रूपांतर) with a time on every line, free and with no login. Marathi is among the weakest languages we measured: even on High accuracy about 73 words in 100 came out wrong, so expect a very rough draft, not a usable text.',
  browserLead:
    'Turn Marathi speech from a video, a voice note or a recording into Devanagari text (ऑडिओचे मजकुरात रूपांतर) with a time on every line, free, with no login, and the file never leaves your device. Marathi is among the weakest languages we measured: even on High accuracy about 73 words in 100 came out wrong, so expect a very rough draft, not a usable text.',
  dropKind: 'video',
  dropNoun: 'Marathi video or audio',

  whyTitle: 'Marathi speech to text: what to expect before you start',
  why: [
    'Marathi is the official language of Maharashtra, with tens of millions of speakers. People use Marathi audio to text to turn a family voice note, a व्याख्यान (lecture), a मुलाखत (interview), a news clip, a kirtan or a YouTube video into text. The uploader opens with Marathi already chosen, and every line of the result has a timestamp. Be ready for mostly wrong text: in our own test High accuracy got about 73 words in 100 wrong and Standard about 105, so Standard is not worth using. At best the result hints at the topic and a few keywords, and some lines will be no help at all. It is not a text to publish, quote or rely on.',
    'What helps is a short, clear clip, one speaker close to the microphone, Marathi chosen by hand, High accuracy and the names you expect in the vocabulary hint. Music, several people talking at once, a strong regional accent and a very long recording do not help. If the text must be right, as in a legal statement, an interview or subtitles, a human Marathi transcriber is still the safe route. Correcting a long draft can take longer than typing the text from the audio.',
  ],

  sections: [
    {
      title: 'What our Marathi test found',
      paragraphs: [
        'We tested the two models behind Standard and High accuracy on 20 clean Marathi clips, people reading sentences aloud. High accuracy got about 73 words in 100 wrong, roughly three words in four. Standard got about 105 wrong words in 100. A figure above 100 is possible because extra and replaced words count as well as missing ones; a blank page would score exactly 100.',
        'Twenty clips is a small sample, the speakers read in a quiet setting, the test ran on an ordinary computer in late October 2026, and the browser version of each model uses compact number formats that can cost a little accuracy. We did not test voice messages, calls, noisy rooms, regional speech or Best accuracy for Marathi, so expect no better there.',
      ],
    },
    {
      title: 'What Marathi output looks like: one real clip',
      paragraphs: [
        'This is one of the test clips, two sentences read aloud in about eight seconds, with nothing corrected. It means: the surface of the Moon is made of rock and dust; the outer layer of the Moon is called the crust. The three lines below are what was said, what Standard wrote and what High accuracy wrote.',
        'Neither line can be used as it stands. Both get the first word, चंद्राचा (of the Moon), and the English word क्रस्ट (crust) right. Elsewhere the words are spelled by sound: आणि (and) became अनी or अणी, and the cluster म्ह in म्हणतात (are called) came out as मह. Both wrote है, the Hindi word for “is”, where Marathi has आहे. In धूळ (dust) the reference has ळ, but High accuracy wrote ड़, a letter of Hindi spelling. That is one clip, not the average; on another, Standard wrote a whole line in Kannada letters.',
      ],
      bullets: [
        {
          title: 'What was said.',
          text: 'चंद्राचा पृष्ठभाग खडक आणि धूळ यांनी बनलेला आहे. चंद्राच्या बाह्य थराला क्रस्ट म्हणतात.',
        },
        {
          title: 'What Standard wrote.',
          text: 'चंद्राचा प्रष्ट्बाग, खडग, अनी दूड्यानी बन लिला है, चंद्राचा बाहे तराला क्रस्ट महनतात.',
        },
        {
          title: 'What High accuracy wrote.',
          text: 'चंद्राचा प्रष्ठभाग खड़क अणी धूड़िया निबन लिला है। चंद्राचा बाहे थराला क्रस्ट महनतात।',
        },
      ],
    },
    {
      title: 'Marathi and Hindi share a script, and the output shows it',
      paragraphs: [
        'Marathi and Hindi are both written in Devanagari and share many words, so the model can drift towards Hindi even when you ask for Marathi. In our test the language was set to Marathi by hand and the output still had Hindi habits. Set Marathi yourself: auto-detect decides from the opening seconds and can pick a neighbouring language such as Hindi.',
        'Marathi says आणि (and) where Hindi says और, and आहे (is) where Hindi has है. The letter ळ is an everyday Marathi letter, as in वेळ (time) and धूळ (dust), while Hindi spells dust धूल, and one letter separates काल (yesterday) from काळ (time, an era). A Marathi sentence normally ends with a full stop, where Hindi uses the danda (।). If you see है, और or । in a Marathi transcript, the model has probably slipped into Hindi; search and replace in the editor can fix them.',
      ],
    },
    {
      title: 'Marathi speech, English words and names',
      paragraphs: [
        'Standard Marathi, as in news and lectures, is the case to hope for. Speech from other regions, such as Vidarbha (where Varhadi is spoken), the Konkan coast or Khandesh, differs in words and intonation, and our test clips did not cover it. Sung parts, as in a kirtan or a lavani song, were not measured and are likely harder.',
        'Marathi speakers mix in English and Hindi words, and Devanagari spellings such as मीटिंग (meeting) and ऑफिस (office) are common. The recogniser may write an English word in Latin letters, in Devanagari or not at all, so use search and replace to make the text consistent. Numbers may come as digits (123) or as Devanagari digits (१२३); check every figure and date against the audio.',
        'Names and places are where a weak model fails first, because an unfamiliar name is spelled by sound. People are often addressed with ताई or दादा (elder sister, elder brother) added to the first name, as in सुनीताताई, so check each name letter by letter. Put the names you expect in the vocabulary hint under More options, in Devanagari.',
      ],
    },
  ],

  howTitle: 'How to convert Marathi audio to text',
  howToDescription:
    'Add a short Marathi recording, keep Marathi and High accuracy chosen, press Transcribe, check each line against the audio and download the text.',
  steps: [
    {
      title: 'Add a short, clear Marathi recording',
      text: 'Drop the file in the box above, or press Choose a file. Begin with a clip of a minute or less. A phone video, a WhatsApp voice note or an MP3 file all work. Marathi is already chosen under Language.',
    },
    {
      title: 'Choose High accuracy, then press Transcribe',
      text: 'Skip Standard for Marathi: in our test it got more words wrong than the clips contain. Pick High accuracy, or Best accuracy if it is offered (we did not measure it for Marathi), then press Transcribe.',
      browser: {
        text: 'Skip Standard for Marathi: in our test it got more words wrong than the clips contain. Pick High accuracy, or Best accuracy if your device offers it (we did not measure it for Marathi, and a choice your device cannot run is greyed out, with the reason). Each is a larger first-time download. Then press Transcribe.',
      },
    },
    {
      title: 'Follow the progress',
      text: 'Lines appear with their times while the file is processed. Enhance audio and Skip silence & music are on by default, and the second one removes many of the lines a model invents in quiet parts.',
      browser: {
        text: 'Lines appear with their times while the file is processed. Enhance audio and Skip silence & music are on by default, and the second one removes many of the lines a model invents in quiet parts. The first time, your browser also downloads the speech model once and keeps it for later.',
      },
    },
    {
      title: 'Correct each line against the audio, then download',
      text: 'Replay a line from its timestamp and fix it in the editor, starting with lines marked as unsure and any है, और or ।. Then check names and numbers and download TXT, SRT, VTT, Markdown, JSON or PDF.',
    },
  ],

  formatsTitle: 'Files and downloads for Marathi transcripts',
  formatsIntro:
    'The Marathi stays in Devanagari in every download, and the times stay with the lines in SRT, VTT, Markdown and JSON.',
  uploadTitle: 'Files you can add',
  accepts: ['MP4', 'MP3', 'M4A', 'WAV', 'OPUS', 'OGG', 'MOV', 'WEBM'],
  downloads: [
    { name: 'TXT', use: 'Marathi text to correct, quote and paste' },
    { name: 'SRT', use: 'Marathi subtitles for players and editors, once corrected' },
    { name: 'VTT', use: 'Marathi subtitles for web video' },
    { name: 'PDF', use: 'a printable copy of the draft' },
    { name: 'Markdown', use: 'text with headings and times' },
    { name: 'JSON', use: 'lines and times for your own tools' },
  ],

  tipsTitle: 'Tips for getting something useful out of Marathi',
  tips: [
    {
      title: 'Choose Marathi yourself.',
      text: 'Leave auto-detect alone: a recording that opens with Hindi, English or music can be taken for another language.',
    },
    {
      title: 'Use High accuracy, not Standard.',
      text: 'High accuracy had about 73 words in 100 wrong in our test and Standard about 105. Neither gives a text to publish, but High accuracy is the better of two poor options.',
    },
    {
      title: 'Give the hint your names in Devanagari.',
      text: 'A weak model spells people, villages and brands by sound. Write the ones you expect into the vocabulary hint under More options, in Devanagari. It may nudge a spelling, not fix a misheard sentence.',
    },
    {
      title: 'Saving Marathi text and subtitles.',
      text: 'TXT, SRT, VTT and Markdown are saved as UTF-8, so the Devanagari letters should show in any current editor, browser or subtitle player. If a player shows boxes, pick a font with Devanagari in its subtitle settings.',
      browser: {
        text: 'TXT, SRT, VTT and Markdown are saved as UTF-8, so the Devanagari letters should show in any current editor, browser or subtitle player. If a player shows boxes, pick a font with Devanagari in its subtitle settings. For a PDF, your browser opens its print window: choose Save as PDF there.',
      },
    },
  ],

  faqs: [
    {
      question: 'Can I convert Marathi audio to text for free?',
      answer:
        '{limits} There is no sign-up and no daily or monthly quota, so you can try as many Marathi recordings as you like.',
      browser: {
        answer:
          'Yes. There is no sign-up, no limit on length and no daily or monthly quota. The recording is transcribed on your own device and is not uploaded, so a long file only takes longer, depending on your phone or computer.',
      },
    },
    {
      question: 'How accurate is Marathi speech to text?',
      answer:
        'Poorly. On 20 clean clips, High accuracy got about 73 words in 100 wrong and Standard about 105, so most words are wrong. Treat the result as rough notes, check every line against the audio and try a short clip first. For text you must rely on, a human Marathi transcriber is still the safe route.',
    },
    {
      question: 'Why does my Marathi text look like Hindi?',
      answer:
        'Both languages use Devanagari and share many words, so a weak model can drift from one to the other. In our test, with Marathi chosen, the output still had है for आहे and the Hindi danda । ending sentences. Choose Marathi by hand, then fix those in the editor.',
    },
    {
      question: 'Can I get English text from Marathi audio?',
      answer:
        'You can choose Translate to English in More options, but we did not measure it for Marathi. The model has to understand the Marathi first, and that part is weak, so treat the English as a rough hint at the meaning.',
    },
    {
      question: 'Can I get Marathi in English letters?',
      answer:
        'No. The Roman-letter style, Hinglish, is for Hindi only, so Marathi is written in Devanagari.',
    },
  ],

  links: [
    {
      label: 'Hindi audio to text',
      path: '/hindi-audio-to-text',
      note: 'The page to use if the speaker is really speaking Hindi and not Marathi, with a Roman-letter (Hinglish) option.',
    },
    {
      label: 'How to get a more accurate transcript',
      path: '/guides/accurate-transcripts',
      note: 'Advice on recording, choosing the language and using the vocabulary hint, which count most for a weak language such as Marathi.',
    },
    {
      label: 'Whisper accuracy by language',
      path: '/guides/whisper-accuracy-by-language',
      note: 'How we ran the same kind of test and how to read an error rate, shown for 16 languages other than Marathi.',
    },
    {
      label: 'WhatsApp voice message to text',
      path: '/whatsapp-voice-message-to-text',
      note: 'Save a Marathi voice note from a chat and try a short one here first.',
    },
  ],
};
