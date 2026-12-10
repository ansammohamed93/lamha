import { palette } from './site-palette.js';
const shots=[{p:0,r:25.2,elev:.14,az:.18,tx:5.3,ty:4.62},{p:.48,r:23.4,elev:.13,az:.34,tx:5.65,ty:4.56},{p:1,r:25,elev:.24,az:.06,tx:5.52,ty:4.55}];
const shotsLtr=[{p:0,r:26,elev:.15,az:-.16,tx:-5.47,ty:4.54},{p:.48,r:23.8,elev:.14,az:-.32,tx:-5.69,ty:4.5},{p:1,r:25.5,elev:.24,az:-.04,tx:-5.6,ty:4.52}];
const common={id:'lamha',shots,shotsLtr,introTo:.76,introSeconds:2.6,mobileRadius:1.02,mobileRadiusLtr:1.02,mobileLift:-1.36,fullWidthArt:true};
const light={...common,palette:palette({field:'#a9c6c3',band:'#e6f2ef',ground:'#9ab3b1',horizon:'#c8dad7',mass:'#12151b',rim:'#2b3a3b',accent:'#7fa8a1',hot:'#dff2ec',dim:'#dbe8e6',shadow:[.10,.16,.16]})};
const dark={...common,palette:palette({dark:true,field:'#121a1a',band:'#22322f',ground:'#1b2927',horizon:'#223230',mass:'#0d1214',rim:'#28393a',accent:'#8fbdb4',hot:'#cfeee6',dim:'#d8e7e3',shadow:[.01,.02,.02]})};
export const site={ light,dark,loadObject:()=>import('./lamhaObject.js') };
