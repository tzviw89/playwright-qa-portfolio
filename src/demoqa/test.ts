import { test as base, expect } from '@playwright/test';
import { AccordianPage } from './accordian.page';
import { blockDemoQaAds } from './ads';
import { AlertsPage } from './alerts.page';
import { AutoCompletePage } from './auto-complete.page';
import { BrokenLinksImagesPage } from './broken-links-images.page';
import { BrowserWindowsPage } from './browser-windows.page';
import { ButtonsPage } from './buttons.page';
import { CheckboxPage } from './checkbox.page';
import { DatePickerPage } from './date-picker.page';
import { DragabblePage } from './dragabble.page';
import { DroppablePage } from './droppable.page';
import { DynamicPropertiesPage } from './dynamic-properties.page';
import { FramesPage } from './frames.page';
import { LinksPage } from './links.page';
import { MenuPage } from './menu.page';
import { ModalDialogsPage } from './modal-dialogs.page';
import { NestedFramesPage } from './nested-frames.page';
import { PracticeFormPage } from './practice-form.page';
import { ProgressBarPage } from './progress-bar.page';
import { RadioButtonPage } from './radio-button.page';
import { ResizablePage } from './resizable.page';
import { SelectMenuPage } from './select-menu.page';
import { SelectablePage } from './selectable.page';
import { SliderPage } from './slider.page';
import { SortablePage } from './sortable.page';
import { TabsPage } from './tabs.page';
import { TextBoxPage } from './text-box.page';
import { ToolTipsPage } from './tool-tips.page';
import { UploadDownloadPage } from './upload-download.page';
import { WebTablesPage } from './web-tables.page';

type DemoQaFixtures = {
  accordian: AccordianPage;
  alerts: AlertsPage;
  autoComplete: AutoCompletePage;
  brokenLinksImages: BrokenLinksImagesPage;
  browserWindows: BrowserWindowsPage;
  buttons: ButtonsPage;
  checkbox: CheckboxPage;
  datePicker: DatePickerPage;
  dragabble: DragabblePage;
  droppable: DroppablePage;
  dynamicProperties: DynamicPropertiesPage;
  frames: FramesPage;
  links: LinksPage;
  menu: MenuPage;
  modalDialogs: ModalDialogsPage;
  nestedFrames: NestedFramesPage;
  practiceForm: PracticeFormPage;
  progressBar: ProgressBarPage;
  radioButton: RadioButtonPage;
  resizable: ResizablePage;
  selectMenu: SelectMenuPage;
  selectable: SelectablePage;
  slider: SliderPage;
  sortable: SortablePage;
  tabs: TabsPage;
  textBox: TextBoxPage;
  toolTips: ToolTipsPage;
  uploadDownload: UploadDownloadPage;
  webTables: WebTablesPage;
};

/**
 * Every DemoQA page gets ad traffic aborted on the context so overlays
 * never cover Submit, radio labels, table actions, the button row, the check box tree,
 * the select menus, the date pickers, the accordian headings, the tab headings,
 * the tool tip targets, the slider, the progress bar, the auto complete fields,
 * the sortable list and grid, the selectable list and grid, the droppable boxes,
 * the resizable handles, the dragabble boxes, the menu items, the modal buttons,
 * the links, the broken links and images, the download button and the upload input,
 * the dynamic properties buttons, the frames, the alert buttons, the nested frames,
 * or the browser window buttons.
 */
export const test = base.extend<DemoQaFixtures>({
  context: async ({ context }, use) => {
    await blockDemoQaAds(context);
    await use(context);
  },

  accordian: async ({ page }, use) => {
    const accordian = new AccordianPage(page);
    await accordian.open();
    await use(accordian);
  },

  alerts: async ({ page }, use) => {
    const alerts = new AlertsPage(page);
    await alerts.open();
    await use(alerts);
  },

  autoComplete: async ({ page }, use) => {
    const autoComplete = new AutoCompletePage(page);
    await autoComplete.open();
    await use(autoComplete);
  },

  brokenLinksImages: async ({ page }, use) => {
    const brokenLinksImages = new BrokenLinksImagesPage(page);
    await brokenLinksImages.open();
    await use(brokenLinksImages);
  },

  browserWindows: async ({ page }, use) => {
    const browserWindows = new BrowserWindowsPage(page);
    await browserWindows.open();
    await use(browserWindows);
  },

  buttons: async ({ page }, use) => {
    const buttons = new ButtonsPage(page);
    await buttons.open();
    await use(buttons);
  },

  checkbox: async ({ page }, use) => {
    const checkbox = new CheckboxPage(page);
    await checkbox.open();
    await use(checkbox);
  },

  datePicker: async ({ page }, use) => {
    const datePicker = new DatePickerPage(page);
    await datePicker.open();
    await use(datePicker);
  },

  dragabble: async ({ page }, use) => {
    const dragabble = new DragabblePage(page);
    await dragabble.open();
    await use(dragabble);
  },

  droppable: async ({ page }, use) => {
    const droppable = new DroppablePage(page);
    await droppable.open();
    await use(droppable);
  },

  dynamicProperties: async ({ page }, use) => {
    const dynamicProperties = new DynamicPropertiesPage(page);
    await dynamicProperties.open();
    await use(dynamicProperties);
  },

  frames: async ({ page }, use) => {
    const frames = new FramesPage(page);
    await frames.open();
    await use(frames);
  },

  links: async ({ page }, use) => {
    const links = new LinksPage(page);
    await links.open();
    await use(links);
  },

  menu: async ({ page }, use) => {
    const menu = new MenuPage(page);
    await menu.open();
    await use(menu);
  },

  modalDialogs: async ({ page }, use) => {
    const modalDialogs = new ModalDialogsPage(page);
    await modalDialogs.open();
    await use(modalDialogs);
  },

  nestedFrames: async ({ page }, use) => {
    const nestedFrames = new NestedFramesPage(page);
    await nestedFrames.open();
    await use(nestedFrames);
  },

  practiceForm: async ({ page }, use) => {
    const practiceForm = new PracticeFormPage(page);
    await practiceForm.open();
    await use(practiceForm);
  },

  progressBar: async ({ page }, use) => {
    const progressBar = new ProgressBarPage(page);
    await progressBar.open();
    await use(progressBar);
  },

  radioButton: async ({ page }, use) => {
    const radioButton = new RadioButtonPage(page);
    await radioButton.open();
    await use(radioButton);
  },

  resizable: async ({ page }, use) => {
    const resizable = new ResizablePage(page);
    await resizable.open();
    await use(resizable);
  },

  selectMenu: async ({ page }, use) => {
    const selectMenu = new SelectMenuPage(page);
    await selectMenu.open();
    await use(selectMenu);
  },

  selectable: async ({ page }, use) => {
    const selectable = new SelectablePage(page);
    await selectable.open();
    await use(selectable);
  },

  slider: async ({ page }, use) => {
    const slider = new SliderPage(page);
    await slider.open();
    await use(slider);
  },

  sortable: async ({ page }, use) => {
    const sortable = new SortablePage(page);
    await sortable.open();
    await use(sortable);
  },

  tabs: async ({ page }, use) => {
    const tabs = new TabsPage(page);
    await tabs.open();
    await use(tabs);
  },

  textBox: async ({ page }, use) => {
    const textBox = new TextBoxPage(page);
    await textBox.open();
    await use(textBox);
  },

  toolTips: async ({ page }, use) => {
    const toolTips = new ToolTipsPage(page);
    await toolTips.open();
    await use(toolTips);
  },

  uploadDownload: async ({ page }, use) => {
    const uploadDownload = new UploadDownloadPage(page);
    await uploadDownload.open();
    await use(uploadDownload);
  },

  webTables: async ({ page }, use) => {
    const webTables = new WebTablesPage(page);
    await webTables.open();
    await use(webTables);
  },
});

export { expect };
