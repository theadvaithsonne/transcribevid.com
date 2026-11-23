import { ToolPageContent } from '../tool-page.model';

export const CONTENT: ToolPageContent = {
  eyebrow: 'Telugu audio to text',
  h1: 'Telugu (తెలుగు) audio to text, with honest limits',
  lead: 'Turn Telugu speech from a video, a voice note or a recording into Telugu text with a time on every line. ఆడియో నుండి టెక్స్ట్ is free here, with no login. Telugu is one of the weakest languages we measured: in our test most words came out wrong, so the result is a rough draft at best, and this page tells you what to expect before you start.',
  browserLead:
    'Turn Telugu speech from a video, a voice note or a recording into Telugu text with a time on every line. ఆడియో నుండి టెక్స్ట్ is free here, with no login, and the file never leaves your device. Telugu is one of the weakest languages we measured: in our test most words came out wrong, so the result is a rough draft at best, and this page tells you what to expect before you start.',
  dropKind: 'video',
  dropNoun: 'Telugu video or audio',

  whyTitle: 'Telugu speech to text: a rough draft, not a finished transcript',
  why: [
    'Be ready for output that is mostly wrong. In our test, High accuracy got about 79 words in 100 wrong on Telugu, so most words need fixing, and Standard wrote more wrong words than the clips contain (about 102 in 100). What you get is a rough draft. It can still help you find out what a recording is about, pick out some words and names, and jump to the right minute by its time. It is not a text to publish, send or rely on, and for anything that matters a human Telugu transcriber is still the safe choice.',
    'Telugu is the main language of Andhra Pradesh and Telangana in India, and is also spoken in other states and abroad. People look for Telugu audio to text or Telugu voice to text when they have an ఉపన్యాసం (lecture), a సమావేశం (meeting), an ఇంటర్వ్యూ (interview) or a వాయిస్ మెసేజ్ (voice message) and want it as text. This page opens the uploader with Telugu already chosen under Language.',
  ],

  sections: [
    {
      title: 'What the Telugu numbers mean for you',
      paragraphs: [
        'We ran the two models behind Standard and High accuracy on 20 clean Telugu clips, people reading sentences aloud in a quiet room, on 28 October 2026 on an ordinary computer, and counted wrong, missing and extra words per 100 reference words. High accuracy got about 79 in 100 wrong. Standard got about 102 in 100, more than the clips contain: it wrote words nobody said, and on one clip it got stuck repeating the same few letters.',
        'Twenty clips is a small test, and the clips are easier than most real recordings: one speaker, a prepared sentence, little noise and no music. We did not test Telugu voice notes, phone calls or meetings, so do not expect better. The browser version of each model uses compact number formats, so real results may be slightly worse.',
        'Choose High accuracy: Standard is not worth using for Telugu, with about 102 wrong in 100 against about 79. We have no Telugu number for Best accuracy.',
      ],
    },
    {
      title: 'One Telugu clip, as each model wrote it',
      paragraphs: [
        'This is one of the 20 test clips, about 7 seconds long. High accuracy did better on it than its average over the 20 clips, so it shows what its errors look like when it does well, not what to expect every time. The sentence says that the disease spreads through pigs and later passes to people through mosquitoes.',
      ],
      bullets: [
        {
          title: 'Read aloud.',
          text: '“వ్యాధి పందుల ద్వారా వ్యాపిస్తుంది, ఇది తరువాత దోమల ద్వారా మనుషులకి సోకుతుంది.”',
        },
        {
          title: 'Standard wrote.',
          text: '“పచుథు పించికు”. That is two short words instead of a whole sentence, and neither is a word from it.',
        },
        {
          title: 'High accuracy wrote.',
          text: '“వ్యాది పందుల ద్వార వ్యాపిస్తుంది ఇది తరువాత దోమల ద్వార మనుషిలకి సోకుతుంది”. Six of the ten words match. The other four differ by one letter or vowel sign: ధ became ద, ద్వారా lost its last long ా sign (twice), and మనుషులకి became మనుషిలకి. Each slip is small but leaves a misspelt word, and the comma and full stop are gone: High accuracy wrote no punctuation on any of the three clips we looked at. On the other two clips a smaller share of the words came out right.',
        },
      ],
    },
    {
      title: 'Telugu script, spelling and names to check',
      bullets: [
        {
          title: 'Small marks change the word.',
          text: 'In Telugu script each consonant carries a vowel shown by a sign beside, above or below it, and vowel length matters. Close sounds such as ధ and ద are different letters. Every slip in the clip above was of this kind, so read slowly with the audio playing.',
        },
        {
          title: 'The wrong script.',
          text: 'On one of the three clips, even with Telugu chosen by hand, Standard wrote the Telugu sounds in Devanagari, the script of Hindi. If a line has letters that are not Telugu, throw it away: the model has lost the language.',
        },
        {
          title: 'Long words with endings.',
          text: 'Telugu joins endings to the word, as in మనుషులకి, where కి means “to”. A recogniser can cut such a word in the wrong place and misspell it: on another clip High accuracy wrote ముడుచలేని (“that cannot fold”) as three pieces, ముడి చలే ని. Joined, that is ముడిచలేని, one vowel sign away from the right word. Join pieces in the editor and check the spelling and endings.',
        },
        {
          title: 'Numbers and English words.',
          text: 'In one clip the reference writes a time as 1200 and GMT as జిఎమ్ టి. High accuracy wrote the number out in Telugu words and GMT as జియం టి, close in sound but spelled differently. Telugu also has its own digits (౧ ౨ ౩). Check every number, date and amount, including those said in లక్ష (lakh) or కోటి (crore).',
        },
      ],
    },
    {
      title: 'How people speak Telugu, and when a draft is worth having',
      paragraphs: [
        'Telugu sounds different in coastal Andhra, in Rayalaseema and in Telangana, and everyday speech differs from the formal written style; both నుండి and నుంచి are used for “from”. We did not test regional speech, so a strong accent is likely to do worse than the numbers above. English words mixed into speech may come out in Telugu letters, in Latin letters or not at all.',
      ],
      bullets: [
        {
          title: 'Worth trying.',
          text: 'A short clear clip, one speaker close to the microphone, Telugu chosen by hand and High accuracy. Use the lines and their times to find your way around the recording, not to search for every topic.',
        },
        {
          title: 'Not worth it.',
          text: 'Standard, auto-detect, a long meeting with several people, music or noise, or a strong regional accent. Expect little you can use.',
        },
        {
          title: 'The safe route.',
          text: 'For a record, subtitles you will publish or anything others will rely on, ask a human Telugu transcriber. Otherwise use the draft as a map and check every line.',
        },
      ],
    },
  ],

  howTitle: 'How to convert Telugu audio to text',
  howToDescription:
    'Add a short, clear Telugu recording, choose High accuracy, press Transcribe, check every line against the audio and download the text.',
  steps: [
    {
      title: 'Add a short, clear Telugu recording',
      text: 'Put the file in the drop box above, or press Choose a file. Start with a minute or two of one person speaking. Phone videos, voice notes and MP3 or M4A recordings all work. Telugu is already chosen under Language.',
    },
    {
      title: 'Choose High accuracy, then press Transcribe',
      text: 'For Telugu, Standard is not worth using. Choose High accuracy, the level we measured, then press Transcribe.',
      browser: {
        text: 'For Telugu, Standard is not worth using. Choose High accuracy, the level we measured, or Best accuracy if your device offers it (a choice it cannot run is greyed out, with the reason); each is a larger first-time download. Then press Transcribe.',
      },
    },
    {
      title: 'Follow the progress',
      text: 'Lines appear with their times while the file is processed. Enhance audio and Skip silence & music are on by default; the second one takes out most of the lines a weak model makes up in quiet parts.',
      browser: {
        text: 'Lines appear with their times while the file is processed. Enhance audio and Skip silence & music are on by default; the second one takes out most of the lines a weak model makes up in quiet parts. The first time, your browser also downloads the speech model once and keeps it for later.',
      },
    },
    {
      title: 'Check every line against the audio, then download',
      text: 'Replay each line from its timestamp and correct it in the editor, starting with the lines marked as unsure. Then download TXT, SRT, VTT, Markdown, JSON or PDF.',
    },
  ],

  formatsTitle: 'Files and downloads for Telugu transcripts',
  formatsIntro:
    'Whatever the recording format, only its sound is read. Telugu letters are kept as they are in the text downloads, saved as UTF-8.',
  uploadTitle: 'Files you can add',
  accepts: ['MP4', 'MP3', 'M4A', 'WAV', 'OPUS', 'OGG', 'MOV', 'WEBM'],
  downloads: [
    { name: 'TXT', use: 'Telugu text to correct, quote and paste' },
    { name: 'SRT', use: 'Telugu subtitles (ఉపశీర్షికలు) for players and editors' },
    { name: 'VTT', use: 'Telugu subtitles for web video' },
    { name: 'PDF', use: 'a printable transcript' },
    { name: 'Markdown', use: 'text with headings and times' },
    { name: 'JSON', use: 'lines and times for your own tools' },
  ],

  tipsTitle: 'Tips to get the most from a weak result',
  tips: [
    {
      title: 'Cut the recording down first.',
      text: 'With a language this hard, correcting the text is likely to take longer than the recording lasts. Trim the recording to the part you need.',
    },
    {
      title: 'Leave the language on Telugu.',
      text: 'Auto-detect decides from the first seconds, and a clip that opens with an English greeting or a song can be taken for another language. The uploader opens with Telugu chosen, so leave it.',
    },
    {
      title: 'Spell your names in the vocabulary hint.',
      text: 'Under More options, type names of people and places in Telugu letters, such as హైదరాబాద్, విజయవాడ or విశాఖపట్నం (also said వైజాగ్). It may help a little; we did not measure it for Telugu, so check those words anyway.',
    },
    {
      title: 'Saving Telugu text and subtitles.',
      text: 'TXT, SRT, VTT and Markdown are saved as UTF-8. If stacked letters look broken in an old editor or player, try another font or player before you blame the transcript.',
      browser: {
        text: 'TXT, SRT, VTT and Markdown are saved as UTF-8. If stacked letters look broken in an old editor or player, try another font or player before you blame the transcript. For a Telugu PDF, your browser opens its print window: choose Save as PDF there.',
      },
    },
  ],

  faqs: [
    {
      question: 'Can I convert Telugu audio to text for free?',
      answer:
        '{limits} There is no sign-up and no daily or monthly quota, so you can try as many Telugu recordings as you like.',
      browser: {
        answer:
          'Yes. There is no sign-up, no limit on length and no daily or monthly quota. The recording is transcribed on your own device and is not uploaded, so a long file just takes longer, depending on your phone or computer.',
      },
    },
    {
      question: 'How accurate is Telugu speech to text?',
      answer:
        'Poor: most words were wrong. On 20 clean clips, High accuracy got about 79 words in 100 wrong and Standard about 102. Treat the result as a rough draft with timestamps, check every line with the audio, and use a human transcriber for any text others will rely on.',
    },
    {
      question: 'Why does Telugu come out worse than many other languages?',
      answer:
        'We cannot say for certain, but the most likely reason is that these models heard much less Telugu than English or Spanish while they were trained.',
    },
    {
      question: 'Can I get English text from Telugu audio?',
      answer:
        'You can set Output to Translate to English in More options, but we did not measure it for Telugu. The Telugu recognition underneath is weak, so treat any English as a rough guide to the topic, not as a translation.',
    },
    {
      question: 'Can I make Telugu subtitles for a video?',
      answer:
        'Only as a rough first draft, and you should expect to retype most lines. Transcribe the video, correct every line while you listen, then download SRT or VTT. Do not publish the file before it is corrected. The guide to adding subtitles shows how to attach it.',
    },
  ],

  links: [
    {
      label: 'Translate speech to English',
      path: '/translate-audio-to-english',
      note: 'How translation to English works in general; we did not measure it for Telugu.',
    },
    {
      label: 'Lecture to text',
      path: '/lecture-to-text',
      note: 'How the search box and Replace help with a lecture transcript, to read alongside the Telugu limits on this page.',
    },
    {
      label: 'How to add subtitles to a video',
      path: '/guides/how-to-add-subtitles-to-a-video',
      note: 'Put a corrected Telugu SRT or VTT file on a video in YouTube, VLC or an editor.',
    },
    {
      label: 'Whisper accuracy by language',
      path: '/guides/whisper-accuracy-by-language',
      note: 'How the accuracy tests were run, to read next to Telugu at about 102 wrong words in 100 on Standard and 79 on High accuracy.',
    },
  ],
};
