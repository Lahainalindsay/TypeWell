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
 ['In Settings → General → Keyboard → Keyboards → Add New Keyboard, look for Hawaiian and select it. Switch with the globe key.', 'Touch and hold a vowel to find its kahakō form. Check the ʻokina in the test field below.'],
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
 const steps = id === 'hawaiian' ? hawaiianSteps[selected] : [
  'Check your existing keyboard language list first. Select a compatible layout and test the characters shown below.',
  platform.setup, platform.switch,
 ];
 return <div className={styles.deviceGuides}>
  <div className={styles.devicePicker} role="group" aria-label="Choose your device">
   {platforms.map(({ name, icon: Icon }, index) => <button key={name} type="button" aria-pressed={index === selected} onClick={() => setSelected(index)}><Icon aria-hidden="true" size={25}/><span>{name}</span></button>)}
  </div>
  <section className={styles.devicePanel} aria-live="polite" aria-label={platform.name + ' instructions'}>
   <h3>Set up {id === 'hawaiian' ? 'Hawaiian' : name} on {platform.name}</h3>
   <ol>{steps.map(step => <li key={step}>{step}</li>)}</ol>
   <p><a href={id === 'hawaiian' ? hawaiianSources[selected] : nativeHelp[selected]}>Operating system and character guidance →</a></p>
   {id !== 'hawaiian' && <p><a href={`https://keyman.com/keyboards/${keymanId}`}>Alternative {name} layout</a> · <a href={platform.help}>Keyman instructions for {platform.name}</a></p>}
   {id === 'cherokee' && <p><a href="https://language.cherokee.gov/fonts-and-keyboards/cherokee-keyboards/">Cherokee Nation’s device and syllabary instructions</a></p>}
   <p>Check <bdi>{sample ?? writingNotes[id].sample}</bdi> in the unscored field below.</p>
  </section>
  <p className={styles.note}>Instructions follow the linked provider documentation. Physical-device setup has not been tested.</p>
 </div>;
}
