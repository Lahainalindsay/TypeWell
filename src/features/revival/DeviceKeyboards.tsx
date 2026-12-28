'use client';

import { useEffect, useState } from 'react';
import { Laptop, Monitor, Smartphone } from 'lucide-react';
import styles from '../../../app/language-revival/[language]/guide.module.css';
import { writingNotes } from './pathways';

const layouts: Record<string, [name: string, keymanId: string, sample?: string]> = {
  hawaiian: ['Hawaiian Basic', 'basic_kbdhaw'],
  maori: ['Maori Basic', 'basic_kbdmaori'],
  cherokee: ['Cherokee Nation Basic', 'basic_kbdcher', 'Ꭰ Ꮒ Ꭶ Ꮣ Ꮳ Ꮃ Ꭹ · ꭰ ꮒ ꭶ'],
  basque: ['Spanish Basic', 'basic_kbdsp', 'ñ Ñ Euskara'],
  welsh: ['Cymraeg Fodern', 'cymraeg_fodern', 'â ŵ ŷ Â Ŵ Ŷ ’'],
  irish: ['United States-International Basic', 'basic_kbdusx'],
  'scottish-gaelic': ['Gaelic Basic', 'basic_kbdgae'],
  manx: ['United States-International Basic', 'basic_kbdusx', 'Gaelg ç çh'],
  'taiwanese-taigi': ['PhahTaigi POJ', 'taigi_poj', 'â ū ō u̍ o͘ ⁿ'],
  'sorani-kurdish': ['Central Kurdish Basic', 'basic_kbdkurd'],
};

const platforms = [
  {
    name: 'iPhone & iPad', icon: Smartphone,
    setup: 'Install Keyman from the App Store, then open the layout page on your device and choose Install keyboard. In Settings → General → Keyboard → Keyboards → Add New Keyboard, add Keyman.',
    switch: 'In the test, use the globe key to select Keyman. Hold the Keyman globe and choose the installed layout.',
    help: 'https://help.keyman.com/products/iphone-and-ipad/',
  },
  {
    name: 'Android', icon: Smartphone,
    setup: 'Install Keyman from Google Play and add the layout from its Install keyboard link. Enable Keyman under the phone’s on-screen keyboard settings.',
    switch: 'While typing, use Android’s input-method picker to switch to Keyman, then choose the installed layout from its language menu.',
    help: 'https://help.keyman.com/products/android/',
  },
  {
    name: 'macOS', icon: Laptop,
    setup: 'Install Keyman for macOS, then open the layout’s downloaded keyboard package to add it in Keyman Configuration.',
    switch: 'Select Keyman from the macOS Input menu and choose the installed layout from that menu.',
    help: 'https://help.keyman.com/products/mac/',
  },
  {
    name: 'Windows', icon: Monitor,
    setup: 'Install Keyman for Windows. Download the layout from its Install keyboard link and open the package to add it.',
    switch: 'Open the Keyman icon in the taskbar notification area and select the installed layout.',
    help: 'https://help.keyman.com/products/windows/',
  },
];


const nativeHelp = [
 'https://support.apple.com/guide/iphone/add-or-change-keyboards-iph73b71eb/ios',
 'https://support.google.com/gboard/answer/7068494',
 'https://support.apple.com/guide/mac-help/write-in-another-language-mchlp1406/mac',
 'https://support.microsoft.com/en-us/windows/hardware/input-devices/manage-the-language-and-keyboard-input-layout-settings-in-windows',
];
const hawaiianSteps = [
 ['In Settings → General → Keyboard → Keyboards → Add New Keyboard, look for Hawaiian and select it. Switch with the globe key.', 'Touch and hold a vowel to find its kahakō form. Check the ʻokina when you open the typing test.'],
 ['In Gboard settings, select Languages → Add keyboard → Hawaiian. Choose the layout and confirm.', 'Switch with the globe or language key. Check the marked vowels and ʻokina before continuing.'],
 ['Open System Settings → Keyboard → Text Input → Edit. Add Hawaiian and select it from the Input menu.', 'On the Hawaiian layout, the apostrophe key enters ʻ. Hold Option and press a vowel for a kahakō.'],
 ['Open Settings → Time & language → Language & region. Add Hawaiian and its keyboard.', 'Switch using Windows + Space. The apostrophe key enters ʻ. Hold the right Alt key and press a vowel for a kahakō.'],
];
const hawaiianSources = [
 'https://www.hawaii.edu/offices/communications/standards/hawaiian-language-considerations/',
 nativeHelp[1], 'https://www.hawaii.edu/askus/428', 'https://www.hawaii.edu/askus/430',
];

export default function DeviceKeyboards({ id }: { id: string }) {
 const [selected, setSelected] = useState(0);
 useEffect(() => {
  const agent = navigator.userAgent;
  setSelected(/Android/i.test(agent) ? 1 : /iPhone|iPad/i.test(agent) || (/Macintosh/i.test(agent) && navigator.maxTouchPoints > 1) ? 0 : /Macintosh/i.test(agent) ? 2 : /Windows/i.test(agent) ? 3 : 0);
 }, []);
 const [name, keymanId, sample] = layouts[id];
 const platform = platforms[selected];
 const languageNames: Record<string, string> = { maori: 'Maori', cherokee: 'Cherokee, Uppercase and Lowercase', basque: 'Basque', welsh: 'Welsh', irish: 'Irish', 'scottish-gaelic': 'Scottish Gaelic', manx: 'Manx', 'taiwanese-taigi': 'Southern Min, POJ', 'sorani-kurdish': 'Kurdish (Iran), Arabic' };
 const nativeName = languageNames[id] ?? 'Hawaiian';
 const latin = ['basque', 'welsh', 'irish', 'scottish-gaelic', 'manx', 'maori'].includes(id);
 let steps = hawaiianSteps[selected];
 let source = hawaiianSources[selected];
 if (id !== 'hawaiian') {
  source = nativeHelp[selected];
  steps = [
   'Open your device’s keyboard or input-source settings using the official instructions linked below. Look for a compatible layout and test the sample before starting.',
   'Use the character toolkit if your installed layout cannot produce a required character. A language name in a keyboard list does not guarantee support for every writing convention.',
  ];
  if (selected === 1) {
   source = 'https://support.google.com/gboard/answer/6380730';
   steps = [`In Gboard, open Settings → Languages, add ${nativeName}, select the layout and tap Done. Google lists this language or writing convention among its supported layouts.`, 'Switch with the language key or Android input-method picker. Check every marked letter in the sample; available layouts depend on the installed keyboard version.'];
  } else if (id === 'cherokee') {
   source = 'https://language.cherokee.gov/fonts-and-keyboards/cherokee-keyboards/';
   steps = ['Follow Cherokee Nation’s device-specific instructions linked below. On iPhone and iPad, enable the Cherokee keyboard from Settings → General → Keyboard → Keyboards → Add New Keyboard.', 'For Windows or macOS, choose a compatible syllabary or phonetic layout from Cherokee Nation’s guidance. Use its layout chart; changing a font alone does not change keyboard input.'];
  } else if (id === 'sorani-kurdish' && selected === 3) {
   source = 'https://learn.microsoft.com/en-us/globalization/keyboards/kbdkurd';
   steps = ['In Windows Settings → Time & language → Language & region, add Central Kurdish. Open its language options and select the Central Kurdish keyboard.', 'Switch with Windows + Space. Use Microsoft’s linked layout chart to locate Kurdish letters; an Arabic layout alone is not equivalent.'];
  } else if (id === 'sorani-kurdish' && selected === 0) {
   source = 'https://kurdishcentral.org/keyboard-and-fonts/';
   steps = ['On iOS 13 or later, open Settings → General → Keyboard → Keyboards → Add New Keyboard and select Kurdish, Sorani.', 'Switch with the globe key. Check ڕ ڵ ۆ ێ ە when you open the typing test; use the optional alternative only if your device lacks the native layout.'];
  } else if (id === 'maori' && selected === 2) {
   source = 'https://kupu.maori.nz/about/macrons-keyboard-setup';
   steps = ['Open System Settings → Keyboard → Text Input → Edit. Add the Māori input source and select it from the Input menu.', 'With Māori selected, hold Option and press a vowel to enter its macron form. Check all five vowels before practice.'];
  } else if (id === 'maori' && selected === 3) {
   source = 'https://www.canterbury.ac.nz/study/study-support-info/study-and-discussion-rooms/computer-workrooms/maori-language-keyboard';
   steps = ['In Windows Settings → Time & language → Language & region, add Te Reo Māori. Under its language options, add Māori QWERTY.', 'Switch with Windows + Space. On Māori QWERTY, press the grave-accent key (`), release it, then press a vowel to enter its macron form.'];
  } else if (latin && selected === 2) {
   source = 'https://support.apple.com/guide/mac-help/enter-characters-with-accent-marks-mh27474/mac';
   steps = ['Try your existing Latin input source first. Hold a letter to open the macOS accent menu; choose the required marked form when offered.', 'For additional marks, add ABC – Extended in System Settings → Keyboard → Text Input → Edit. Use Keyboard Viewer to find the available combinations. Check the full sample, especially Welsh ŵ and ŷ or Māori macrons.'];
  } else if (latin && selected === 0) {
   steps = ['Try your existing Latin keyboard first: touch and hold a letter and select the required accent when offered.', 'For missing letters, look for a compatible language keyboard in Settings → General → Keyboard → Keyboards → Add New Keyboard. Switch with the globe key and test the full sample. Availability varies by iOS version.'];
  } else if (latin && selected === 3) {
   source = 'https://learn.microsoft.com/en-us/globalization/windows-keyboard-layouts';
   const windowsLayout = ({ basque: 'Spanish', welsh: 'United Kingdom Extended', irish: 'Irish', 'scottish-gaelic': 'Scottish Gaelic', manx: 'United States-International' } as Record<string, string>)[id];
   steps = [`In Settings → Time & language → Language & region, open the language options and add the ${windowsLayout} keyboard. Switch with Windows + Space.`, 'Use the official layout chart to locate accents and test the full sample. If a required letter is unavailable in your installed version, use the toolkit or the optional Keyman layout.'];
  } else {
   steps = ['Check the native input-source list first. Sorani needs Central Kurdish letters; Taigi practice here uses Pe̍h-ōe-jī, not Mandarin input or a different romanization.', 'If your existing keyboard cannot enter the sample accurately, the optional Keyman layout below provides a convention-specific alternative. Follow its instructions for your device.'];
  }
 }
 return <div className={styles.deviceGuides}>
  <div className={styles.devicePicker} role="group" aria-label="Choose your device">
   {platforms.map(({ name, icon: Icon }, index) => <button key={name} type="button" aria-pressed={index === selected} onClick={() => setSelected(index)}><Icon aria-hidden="true" size={25}/><span>{name}</span></button>)}
  </div>
  <section className={styles.devicePanel} aria-live="polite" aria-label={platform.name + ' instructions'}>
   <h3>Set up {id === 'hawaiian' ? 'Hawaiian' : nativeName} on {platform.name}</h3>
   <ol>{steps.map(step => <li key={step}>{step}</li>)}</ol>
   <p><a href={source}>Operating system and character guidance →</a></p>
   {id !== 'hawaiian' && <p><a href={`https://keyman.com/keyboards/${keymanId}`}>Optional {name} layout</a> · <a href={platform.help}>Keyman instructions for {platform.name}</a></p>}
   {id === 'cherokee' && <p><a href="https://language.cherokee.gov/fonts-and-keyboards/cherokee-keyboards/">Cherokee Nation’s device and syllabary instructions</a></p>}
   <p>Check <bdi>{sample ?? writingNotes[id].sample}</bdi> when you open the typing test.</p>
  </section>
  <p className={styles.note}>Instructions follow the linked provider documentation. Physical-device setup has not been tested.</p>
 </div>;
}
