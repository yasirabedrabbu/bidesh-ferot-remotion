import {CharId} from '../types';

export type HairStyle = 'short' | 'slick' | 'bald' | 'topi' | 'saree' | 'beanie';
export type Facial = 'none' | 'stubble' | 'moustache' | 'moustacheThick' | 'whiteBeard' | 'greyBeard';
export type TopStyle = 'checkShirt' | 'panjabi' | 'saree' | 'coverall' | 'fancyShirt' | 'vest';
export type BottomStyle = 'trousers' | 'jeans' | 'lungi' | 'sareeSkirt';

export type CharSpec = {
  id: CharId;
  name: string;
  skin: [string, string, string];        // light, base, shade
  hair: string;
  hairStyle: HairStyle;
  facial: Facial;
  age: 0 | 1 | 2;
  faceW: number;                          // half width
  jaw: number;
  eye: string;
  brow: number;
  nose: number;
  lip: string;
  female: boolean;
  build: number;
  height: number;
  top: {style: TopStyle; c1: string; c2: string; c3: string; sleeve: 'long' | 'rolled' | 'short'};
  bottom: {style: BottomStyle; c1: string; c2: string};
  shoes: string;
  acc: ('glasses' | 'chain' | 'gamcha' | 'shawl' | 'sunglassesHead' | 'bangles' | 'watch' | 'bindiNone')[];
};

export const CHARS: Record<CharId, CharSpec> = {
  rafiq: {
    id: 'rafiq', name: 'রফিক', skin: ['#d49a68', '#b97b4b', '#8d5833'], hair: '#16110d', hairStyle: 'short',
    facial: 'stubble', age: 0, faceW: 70, jaw: 0.74, eye: '#2a1a10', brow: 1.15, nose: 1.0, lip: '#94574a',
    female: false, build: 1.0, height: 1.0,
    top: {style: 'checkShirt', c1: '#587ca6', c2: '#e3e9f1', c3: '#3f5f86', sleeve: 'rolled'},
    bottom: {style: 'trousers', c1: '#2d3240', c2: '#1d212b'}, shoes: '#3b2b1f', acc: ['watch'],
  },
  chacha: {
    id: 'chacha', name: 'মজিদ চাচা', skin: ['#c08a58', '#a36a3d', '#794a28'], hair: '#eeeae0', hairStyle: 'topi',
    facial: 'whiteBeard', age: 2, faceW: 68, jaw: 0.6, eye: '#3a2412', brow: 1.0, nose: 1.12, lip: '#8a5444',
    female: false, build: 0.9, height: 0.96,
    top: {style: 'panjabi', c1: '#f2ede0', c2: '#d4cdb8', c3: '#ffffff', sleeve: 'long'},
    bottom: {style: 'lungi', c1: '#3f7391', c2: '#dce8ee'}, shoes: '#5a4632', acc: [],
  },
  shiuli: {
    id: 'shiuli', name: 'শিউলি', skin: ['#d9a574', '#c08a5c', '#946239'], hair: '#140e0b', hairStyle: 'saree',
    facial: 'none', age: 0, faceW: 64, jaw: 0.62, eye: '#2b190e', brow: 0.85, nose: 0.82, lip: '#b34d49',
    female: true, build: 0.88, height: 0.94,
    top: {style: 'saree', c1: '#2f9070', c2: '#d9473a', c3: '#e8c35a', sleeve: 'short'},
    bottom: {style: 'sareeSkirt', c1: '#2f9070', c2: '#d9473a'}, shoes: '#6a4a33', acc: ['bangles'],
  },
  ma: {
    id: 'ma', name: 'মা', skin: ['#c48c5a', '#a97141', '#7d4f2a'], hair: '#b9b5b0', hairStyle: 'saree',
    facial: 'none', age: 2, faceW: 66, jaw: 0.6, eye: '#2e1c10', brow: 0.8, nose: 0.95, lip: '#94594c',
    female: true, build: 0.92, height: 0.92,
    top: {style: 'saree', c1: '#d9d5c9', c2: '#7f8696', c3: '#c6c2b6', sleeve: 'short'},
    bottom: {style: 'sareeSkirt', c1: '#d9d5c9', c2: '#7f8696'}, shoes: '#6a5a48', acc: [],
  },
  sumon: {
    id: 'sumon', name: 'সুমন', skin: ['#d39d6c', '#bd8556', '#90603a'], hair: '#0d0907', hairStyle: 'slick',
    facial: 'moustache', age: 0, faceW: 68, jaw: 0.7, eye: '#251509', brow: 1.0, nose: 0.95, lip: '#9a5a4b',
    female: false, build: 0.96, height: 1.01,
    top: {style: 'fancyShirt', c1: '#e47b2d', c2: '#f6d7a8', c3: '#b55a1b', sleeve: 'short'},
    bottom: {style: 'jeans', c1: '#2f4b75', c2: '#223755'}, shoes: '#f0ede6', acc: ['chain', 'sunglassesHead'],
  },
  member: {
    id: 'member', name: 'মেম্বার সাব', skin: ['#c58d5b', '#aa7243', '#7e5028'], hair: '#9a9690', hairStyle: 'bald',
    facial: 'moustacheThick', age: 1, faceW: 82, jaw: 0.86, eye: '#2a1a0e', brow: 1.25, nose: 1.2, lip: '#8e5444',
    female: false, build: 1.34, height: 0.98,
    top: {style: 'panjabi', c1: '#efe6d2', c2: '#27272f', c3: '#8a2f35', sleeve: 'long'},
    bottom: {style: 'lungi', c1: '#5d3f6e', c2: '#d9cde3'}, shoes: '#2a2018', acc: ['glasses', 'shawl'],
  },
  karim: {
    id: 'karim', name: 'করিম ভাই', skin: ['#b57f4f', '#9b6638', '#71441f'], hair: '#1b1612', hairStyle: 'beanie',
    facial: 'greyBeard', age: 1, faceW: 74, jaw: 0.82, eye: '#241408', brow: 1.5, nose: 1.1, lip: '#7f4a3c',
    female: false, build: 1.16, height: 1.0,
    top: {style: 'coverall', c1: '#d8672a', c2: '#f2e46a', c3: '#a8481b', sleeve: 'long'},
    bottom: {style: 'trousers', c1: '#d8672a', c2: '#a8481b'}, shoes: '#2c231b', acc: [],
  },
  extra: {
    id: 'extra', name: 'পাড়ার লোক', skin: ['#b0794a', '#966034', '#6c4121'], hair: '#8d8a84', hairStyle: 'bald',
    facial: 'stubble', age: 1, faceW: 68, jaw: 0.68, eye: '#241408', brow: 1.0, nose: 1.1, lip: '#80493a',
    female: false, build: 0.96, height: 0.98,
    top: {style: 'vest', c1: '#e8e3d6', c2: '#b83a3a', c3: '#f1ece0', sleeve: 'short'},
    bottom: {style: 'lungi', c1: '#7d3f31', c2: '#e6c8a2'}, shoes: '#6b4f36', acc: ['gamcha'],
  },
  extra2: {
    id: 'extra2', name: 'খালা', skin: ['#cf9663', '#b87d4c', '#8a5833'], hair: '#3a3430', hairStyle: 'saree',
    facial: 'none', age: 1, faceW: 70, jaw: 0.66, eye: '#2b190e', brow: 0.9, nose: 0.95, lip: '#a64f46',
    female: true, build: 1.05, height: 0.94,
    top: {style: 'saree', c1: '#dc8a2d', c2: '#7b2f20', c3: '#f0c060', sleeve: 'short'},
    bottom: {style: 'sareeSkirt', c1: '#dc8a2d', c2: '#7b2f20'}, shoes: '#6a4a33', acc: ['bangles'],
  },
};
