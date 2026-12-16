import { ComponentType } from 'react';
import GettingStarted from './GettingStarted';
import Theming from './Theming';
import ButtonPage from './ButtonPage';
import CardPage from './CardPage';
import CheckboxPage from './CheckboxPage';
import DateboxPage from './DateboxPage';
import DropdownPage from './DropdownPage';
import IconPage from './IconPage';
import RadiobuttonPage from './RadiobuttonPage';
import SnackbarPage from './SnackbarPage';
import SvgheadingPage from './SvgheadingPage';
import SwitchPage from './SwitchPage';
import TextboxPage from './TextboxPage';
import TypographyPage from './TypographyPage';

export type DocRoute = { id: string; title: string; Page: ComponentType };

export const navGroups: { title: string; routes: DocRoute[] }[] = [
  {
    title: 'Overview',
    routes: [
      { id: 'getting-started', title: 'Getting started', Page: GettingStarted },
      { id: 'theming', title: 'Theming', Page: Theming },
    ],
  },
  {
    title: 'Components',
    routes: [
      { id: 'button', title: 'Button', Page: ButtonPage },
      { id: 'card', title: 'Card', Page: CardPage },
      { id: 'checkbox', title: 'Checkbox', Page: CheckboxPage },
      { id: 'datebox', title: 'Datebox', Page: DateboxPage },
      { id: 'dropdown', title: 'Dropdown', Page: DropdownPage },
      { id: 'icon', title: 'Icon', Page: IconPage },
      { id: 'radiobutton', title: 'Radiobutton', Page: RadiobuttonPage },
      { id: 'snackbar', title: 'Snackbar', Page: SnackbarPage },
      { id: 'svgheading', title: 'Svgheading', Page: SvgheadingPage },
      { id: 'switch', title: 'Switch', Page: SwitchPage },
      { id: 'textbox', title: 'Textbox', Page: TextboxPage },
      { id: 'typography', title: 'Typography', Page: TypographyPage },
    ],
  },
];

export const routes = navGroups.flatMap((g) => g.routes);
