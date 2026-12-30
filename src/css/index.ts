import haAssistChip from './ha-assist-chip.css';
import haBottomSheet from './ha-bottom-sheet.css';
import haButtonToggleGroup from './ha-button-toggle-group.css';
import haButton from './ha-button.css';
import haCameraPlayer from './ha-camera-player.css';
import haCardElevated from './ha-card-elevated.css';
import haCardFilled from './ha-card-filled.css';
import haCardOutlined from './ha-card-outlined.css';
import haCardTranslucent from './ha-card-translucent.css';
import haCardTransparent from './ha-card-transparent.css';
import haCard from './ha-card.css';
import haConfigInfo from './ha-config-info.css';
import haConfigNavigationList from './ha-config-navigation-list.css';
import haConfigSectionUpdates from './ha-config-section-updates.css';
import haDialogHeader from './ha-dialog-header.css';
import haDialog from './ha-dialog.css';
import haDrawer from './ha-drawer.css';
import haDropdownItem from './ha-dropdown-item.css';
import haDropdown from './ha-dropdown.css';
import haGridLayoutSlider from './ha-grid-layout-slider.css';
import haIconButtonGroup from './ha-icon-button-group.css';
import haIconButton from './ha-icon-button.css';
import haInputChip from './ha-input-chip.css';
import haMarkdown from './ha-markdown.css';
import haMediaPlayerBrowse from './ha-media-player-browse.css';
import haMenuButton from './ha-menu-button.css';
import haPickerComboBox from './ha-picker-combo-box.css';
import haRadioOption from './ha-radio-option.css';
import haSelectBox from './ha-select-box.css';
import haSelect from './ha-select.css';
import haSettingsRow from './ha-settings-row.css';
import haSidebarHideNavrailLabels from './ha-sidebar-hide-navrail-labels.css';
import haSidebar from './ha-sidebar.css';
import haSlider from './ha-slider.css';
import haSwitch from './ha-switch.css';
import haToast from './ha-toast.css';
import haTooltip from './ha-tooltip.css';
import haTopAppBarFixed from './ha-top-app-bar-fixed.css';
import haUserBadge from './ha-user-badge.css';
import homeAssistantMain from './home-assistant-main.css';
import homeAssistant from './home-assistant.css';
import huiCardChild from './hui-card-child.css';
import huiEntitiesCardEditor from './hui-entities-card-editor.css';
import huiEntitiesToggle from './hui-entities-toggle.css';
import huiGridSection from './hui-grid-section.css';
import huiLegacyView from './hui-legacy-view.css';
import huiMediaControlCard from './hui-media-control-card.css';
import huiRootHideAppbar from './hui-root-hide-appbar.css';
import huiRootHideNavbarLabels from './hui-root-hide-navbar-labels.css';
import huiRootHideNavbar from './hui-root-hide-navbar.css';
import huiRootShowAppbarTitle from './hui-root-show-appbar-title.css';
import huiRoot from './hui-root.css';
import huiSectionsView from './hui-sections-view.css';
import huiViewHeader from './hui-view-header.css';
import moreInfoMediaPlayer from './more-info-media_player.css';
import supervisorAppInfo from './supervisor-app-info.css';
import waDialog from './wa-dialog.css';
import waDrawer from './wa-drawer.css';

/**
 * Home Assistant (and other) custom elements to patch when they are added to DOM
 */
export const implicitElements: Record<string, string> = {
	'ha-assist-chip': haAssistChip,
	'ha-button': haButton,
	'ha-button-toggle-group': haButtonToggleGroup,
	'ha-bottom-sheet': haBottomSheet,
	'ha-camera-player': haCameraPlayer,
	'ha-card': haCard,
	'ha-config-info': haConfigInfo,
	'ha-config-navigation-list': haConfigNavigationList,
	'ha-config-section-updates': haConfigSectionUpdates,
	'ha-dialog': haDialog,
	'ha-dialog-header': haDialogHeader,
	'ha-dropdown': haDropdown,
	'ha-dropdown-item': haDropdownItem,
	'ha-grid-layout-slider': haGridLayoutSlider,
	'ha-icon-button': haIconButton,
	'ha-icon-button-group': haIconButtonGroup,
	'ha-input-chip': haInputChip,
	'ha-list-selectable-virtualized': haPickerComboBox, // Appears within ha-picker-combo-box
	'ha-markdown': haMarkdown,
	'ha-media-player-browse': haMediaPlayerBrowse,
	'more-info-media_player': moreInfoMediaPlayer,
	'ha-menu-button': haMenuButton,
	'ha-picker-combo-box': haPickerComboBox,
	'ha-radio-option': haRadioOption,
	'ha-select': haSelect,
	'ha-select-box': haSelectBox,
	'ha-settings-row': haSettingsRow,
	'ha-sidebar': haSidebar,
	'ha-slider': haSlider,
	'ha-switch': haSwitch,
	'ha-top-app-bar-fixed': haTopAppBarFixed,
	'ha-toast': haToast,
	'ha-tooltip': haTooltip,
	'ha-user-badge': haUserBadge,
	'hui-card': huiCardChild, // applied to child hui-*-card
	'hui-media-control-card': huiMediaControlCard,
	'hui-entities-toggle': huiEntitiesToggle,
	'hui-entities-card-editor': huiEntitiesCardEditor,
	'hui-grid-section': huiGridSection,
	'hui-root': huiRoot,
	'hui-sections-view': huiSectionsView,
	'hui-masonry-view': huiLegacyView,
	'hui-sidebar-view': huiLegacyView,
	'hui-panel-view': huiLegacyView,
	'masonry-layout': huiLegacyView,
	'horizontal-layout': huiLegacyView,
	'vertical-layout': huiLegacyView,
	'grid-layout': huiLegacyView,
	'hui-view-header': huiViewHeader,
	'supervisor-app-info': supervisorAppInfo,
	'wa-dialog': waDialog,
	'wa-drawer': waDrawer,
};

/**
 * Home Assistant custom elements to explicitly apply styles to on initial load
 */
export const explicitElements: Record<string, string> = {
	'home-assistant': homeAssistant,
	'home-assistant-main': homeAssistantMain,
	'ha-drawer': haDrawer,
};

/**
 * All custom elements to patch
 */
export const elements = {
	...implicitElements,
	...explicitElements,
};

/**
 * Card type variants
 */
export const cardTypes: Record<string, string> = {
	elevated: haCardElevated,
	filled: haCardFilled,
	outlined: haCardOutlined,
	transparent: haCardTransparent,
	translucent: haCardTranslucent,
};

export {
	// Hide navigation rail labels
	haSidebarHideNavrailLabels,

	// Hide application bar
	huiRootHideAppbar,

	// Hide navigation bar
	huiRootHideNavbar,

	// Hide navigation bar labels
	huiRootHideNavbarLabels,

	// Show application bar view title
	huiRootShowAppbarTitle,
};
