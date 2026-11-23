import { ToolPageContent } from '../tool-page.model';

export const CONTENT: ToolPageContent = {
  eyebrow: 'Gujarati audio to text',
  h1: 'Gujarati audio to text: a rough draft with times, and its limits',
  lead: 'Turn Gujarati speech from a video, a voice note or a recording into Gujarati text (ઓડિયોને ટેક્સ્ટમાં ફેરવો) with a time on every line, free and with no login. Expect a rough draft, not a finished text: in our test about 75 words in 100 were wrong, even on High accuracy.',
  browserLead:
    'Turn Gujarati speech from a video, a voice note or a recording into Gujarati text (ઓડિયોને ટેક્સ્ટમાં ફેરવો) with a time on every line. Free, with no login, and the file never leaves your device. Expect a rough draft, not a finished text: in our test about 75 words in 100 were wrong, even on High accuracy.',
  dropKind: 'video',
  dropNoun: 'Gujarati video or audio',

  whyTitle: 'Gujarati speech to text: read this before you start',
  why: [
    'Gujarati is the language of the state of Gujarat in India and of Gujarati communities in Mumbai, the United Kingdom, the United States, Canada, East Africa and elsewhere. People use Gujarati voice to text for voice notes, speeches, lectures (વ્યાખ્યાન), interviews, news and YouTube videos. This page opens the uploader with Gujarati already chosen under Language.',
    'Gujarati is among the weakest languages in our test of 58. On 20 clean clips, High accuracy got about 75 words in 100 wrong, roughly three in every four, and Standard about 107 in 100, so it is not worth using. What you get is a rough draft that helps you find where a topic comes up and pick out some keywords, never a text to publish or rely on. For anything that must be right, such as a contract, a court record or a published subtitle, a human Gujarati transcriber is still the safe route.',
  ],

  sections: [
    {
      title: 'What our Gujarati test showed',
      paragraphs: [
        'We tested the two models behind Standard and High accuracy in October 2026 on 20 clean Gujarati clips: people reading single sentences aloud, on an ordinary computer. We counted wrong, missing and extra words per 100 words of the correct text. Standard scored about 107; a score above 100 is possible because the model also adds words nobody said. High accuracy scored about 75, which is better but still means most words need fixing.',
        'The browser version of each model uses compact number formats to keep the download small, which usually costs a little accuracy, so results here can be slightly worse than these numbers. We have no Gujarati numbers for noisy or phone-quality recordings, conversation or Best accuracy, and real recordings are usually harder than sentences read aloud. Even clean clips went badly: the models have heard much less Gujarati than Spanish or English.',
      ],
    },
    {
      title: 'One real Gujarati clip, line by line',
      paragraphs: [
        'This is one of the 20 test clips, a sentence of almost 8 seconds read aloud. It means roughly “In the same way, men have to wear trousers that cover the knees.” It is a better-than-average result, not a worst case.',
      ],
      bullets: [
        {
          title: 'Read aloud.',
          text: 'આ જ પ્રમાણે પુરુષોએ ઘૂંટણને ઢાંકતા પેન્ટ પહેરવા પડે છે.',
        },
        {
          title: 'Standard wrote.',
          text: '“आज प्रमाने पुरुषवे गुतनने दाक्वा दाक्ता पेंट पहर्वा पडे चे” These are Gujarati sounds written in Devanagari, the script of Hindi, which would have to be retyped. In the three clips we looked at, Standard also wrote mostly Latin letters, with a few Cyrillic ones, in one and Telugu script with Latin letters in another, and added made-up words.',
        },
        {
          title: 'High accuracy wrote.',
          text: '“આજ પ્રમાણે પુરુશોય ગુટણને ઢાકવા ઢાકતા પેન્ટ પહેરવા પડે છે” The alphabet is right and five of the ten words are exactly right (પ્રમાણે, પેન્ટ, પહેરવા, પડે, છે). The rest have slips: “આ જ” (“this very”) became આજ, which means “today”; પુરુષોએ became પુરુશોય; the nasal dot ં was lost in ઘૂંટણને and ઢાંકતા; and an extra word, ઢાકવા, appeared. In the third clip we looked at, High accuracy changed or lost several words and ended with a broken character.',
        },
      ],
    },
    {
      title: 'Gujarati script and spelling: what to check',
      bullets: [
        {
          title: 'Check the alphabet first.',
          text: 'Gujarati script is a variant of Devanagari without the line along the top of the letters. If the first lines come out in Devanagari or Latin letters, the model has chosen the wrong alphabet: stop, and check that Gujarati and High accuracy are selected.',
        },
        {
          title: 'The nasal dot and vowel length.',
          text: 'The mark ં is common and went missing twice in the sample above. Short and long vowels (ઇ and ઈ, ઉ and ઊ) usually sound the same in modern speech, so the recogniser has to guess which to write. When a word looks nearly right, look at these marks first.',
        },
        {
          title: 'The letters શ and ષ.',
          text: 'These are separate letters, but ષ is often heard like શ, so one may be written for the other, as in પુરુષોએ above. A reader of Gujarati spots these at once.',
        },
        {
          title: 'Digits, amounts and years.',
          text: 'Gujarati has its own digits (૧૨૩) and Western digits (123) are common too, so the text may use either. Amounts are often spoken in લાખ (lakh, 100,000) and કરોડ (crore, 10 million). Check every figure against the audio.',
        },
      ],
    },
    {
      title: 'Dialects, mixed languages and names',
      paragraphs: [
        'Standard Gujarati is the speech of news, lectures and most video. Regional speech, such as Kathiawadi in Saurashtra or the Gujarati of Surat, will be harder. Kutchi, spoken in Kutch, is often treated as a separate language, and we did not test it, so do not rely on this page for it. Everyday Gujarati also mixes in English and Hindi words such as “office” and “meeting”, which may come out in Gujarati script, Latin letters or Devanagari.',
        'Names are where a rough draft is least safe. Gujarati first names often take a respectful ending, ભાઈ for men and બેન for women, usually written joined to the name, as in રમેશભાઈ or જ્યોતિબેન. Check surnames such as પટેલ, શાહ or દેસાઈ and places such as અમદાવાદ, સુરત or રાજકોટ against the audio every time.',
      ],
    },
  ],

  howTitle: 'How to convert Gujarati audio to text',
  howToDescription:
    'Add a short, clear Gujarati recording, choose High accuracy, press Transcribe, correct the text with the audio and download it.',
  steps: [
    {
      title: 'Add a short, clear Gujarati recording',
      text: 'Put the file in the drop box above, or press Choose a file. Start with a clip of a minute or two with one speaker. Phone videos, WhatsApp voice notes and MP3 or M4A files all work. Gujarati is already chosen under Language.',
    },
    {
      title: 'Choose High accuracy, then press Transcribe',
      text: 'For Gujarati, Standard is not worth using: in our test it got about 107 words in 100 wrong. Pick High accuracy, then press Transcribe. We have not measured Best accuracy for Gujarati.',
      browser: {
        text: 'For Gujarati, Standard is not worth using: in our test it got about 107 words in 100 wrong. Pick High accuracy, or Best accuracy if your device offers it (a choice it cannot run is greyed out, with the reason); each is a larger first-time download, and we have not measured Best accuracy for Gujarati. Then press Transcribe.',
      },
    },
    {
      title: 'Check the first lines',
      text: 'Lines appear with their times while the file is processed. Make sure they are in Gujarati script. Enhance audio and Skip silence & music are on by default, and the second one removes many made-up lines.',
      browser: {
        text: 'Lines appear with their times while the file is processed. Make sure they are in Gujarati script. Enhance audio and Skip silence & music are on by default, and the second one removes many made-up lines. The first time, your browser also downloads the speech model once and keeps it for later.',
      },
    },
    {
      title: 'Correct the text with the audio, then download',
      text: 'Replay each line from its timestamp and fix it in the editor, starting with the lines marked as unsure, or retype a line that is too far off. Then download TXT, SRT, VTT, Markdown, JSON or PDF.',
    },
  ],

  formatsTitle: 'Files and downloads for Gujarati transcripts',
  formatsIntro:
    'Whatever the recording format, only its sound is read. Gujarati letters are kept in every download, saved as UTF-8.',
  uploadTitle: 'Files you can add',
  accepts: ['MP4', 'MP3', 'M4A', 'WAV', 'OPUS', 'OGG', 'MOV', 'WEBM'],
  downloads: [
    { name: 'TXT', use: 'Gujarati text to correct, quote and paste' },
    { name: 'SRT', use: 'Gujarati subtitles for players and editors' },
    { name: 'VTT', use: 'Gujarati subtitles for web video' },
    { name: 'PDF', use: 'a printable draft' },
    { name: 'Markdown', use: 'text with headings and times' },
    { name: 'JSON', use: 'lines and times for your own tools' },
  ],

  tipsTitle: 'What helps with Gujarati, and what does not',
  tips: [
    {
      title: 'Set the language by hand.',
      text: 'Auto-detect decides from the start of the file. A clip that opens with an English or Hindi sentence, or with music, can be taken for another language and written in another script.',
    },
    {
      title: 'Work in short pieces, one voice at a time.',
      text: 'Our test clips were single sentences, so short pieces with one speaker each come nearest to what we measured. Overlapping voices, or music behind the voice, make a weak result worse.',
    },
    {
      title: 'Give the vocabulary hint your names and terms.',
      text: 'Under More options, type the names of people, towns and companies and any special terms, in Gujarati script as you want them to appear. It can nudge the recogniser towards your spelling, but it will not rescue a poor result.',
    },
    {
      title: 'Opening Gujarati files correctly.',
      text: 'TXT, SRT, VTT and Markdown are saved as UTF-8. If a player shows boxes or question marks instead of Gujarati letters, set its subtitle encoding to UTF-8 and choose a font that includes Gujarati.',
      browser: {
        text: 'TXT, SRT, VTT and Markdown are saved as UTF-8. If a player shows boxes or question marks instead of Gujarati letters, set its subtitle encoding to UTF-8 and choose a font that includes Gujarati. For a Gujarati PDF, your browser opens its print window: choose Save as PDF there.',
      },
    },
  ],

  faqs: [
    {
      question: 'Can I convert Gujarati audio to text for free?',
      answer:
        '{limits} There is no sign-up and no daily or monthly quota, so you can try as many Gujarati recordings as you like.',
      browser: {
        answer:
          'Yes. There is no sign-up, no limit on length and no daily or monthly quota. The recording is transcribed on your own device and is not uploaded, so a long file just takes longer, depending on your phone or computer.',
      },
    },
    {
      question: 'How accurate is Gujarati speech to text?',
      answer:
        'Not very. On 20 clean clips, High accuracy got about 75 words in 100 wrong and Standard about 107. Treat the result as a rough draft with timestamps, check every line against the audio, and try a short clip before you commit to a long one.',
    },
    {
      question: 'Should I choose Standard or High accuracy for Gujarati?',
      answer:
        'High accuracy. Standard got about 107 words in 100 wrong, and in the clips we looked at it sometimes wrote in the wrong alphabet. High accuracy got about 75 wrong and kept to Gujarati script in those clips. Neither is good enough to publish unchecked.',
    },
    {
      question: 'Can I get English text from Gujarati audio?',
      answer:
        'You can choose Translate to English under More options, and the result is an automatic draft. High accuracy was not trained to translate and may give you Gujarati back, so for this choose Best accuracy or Standard. We have not measured Gujarati to English translation, and the recognition underneath is weak, so treat it as a rough hint at the subject.',
    },
    {
      question: 'Is the Gujarati text good enough to publish or use as subtitles?',
      answer:
        'Not as it comes. About three words in four are wrong even on High accuracy, so someone who reads Gujarati has to check every line, which may not save you time on a long recording. The draft still helps you find where a topic comes up, since each line has a time. For text you must rely on, use a human transcriber.',
    },
  ],

  links: [
    {
      label: 'Whisper accuracy by language',
      path: '/guides/whisper-accuracy-by-language',
      note: 'How we measured Gujarati on 20 clean test clips, and how it compares with the other languages.',
    },
    {
      label: 'Hindi audio to text',
      path: '/hindi-audio-to-text',
      note: 'Use it if the speaker is really talking Hindi rather than Gujarati: it has its own page and better test results.',
    },
    {
      label: 'How to get a more accurate transcript',
      path: '/guides/accurate-transcripts',
      note: 'Cleaner audio, the right language and a vocabulary hint matter most when a language like Gujarati is hard.',
    },
    {
      label: 'WhatsApp voice message to text',
      path: '/whatsapp-voice-message-to-text',
      note: 'Save a short Gujarati voice note from a chat and try it here.',
    },
  ],
};
