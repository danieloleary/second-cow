import '@material/web/button/filled-button.js';
import '@material/web/button/outlined-button.js';
import '@material/web/button/filled-tonal-button.js';
import {styles} from '@material/web/typography/md-typescale-styles.js';
import {applyTheme, argbFromHex, themeFromSourceColor} from '@material/material-color-utilities';

document.adoptedStyleSheets = [...document.adoptedStyleSheets, styles.styleSheet];
const theme = themeFromSourceColor(argbFromHex('#1B5D33'));
applyTheme(theme, {target: document.documentElement});
