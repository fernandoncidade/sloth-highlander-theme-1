/**
 * Deterministic VS Code theme schema builder.
 * Generates modern UI colors, semanticTokenColors, and TextMate tokenColors
 * from a single structured palette without deprecated keys.
 */

import { mix, withAlpha } from './color-utils.mjs';

/**
 * Returns a new object with keys sorted lexicographically for reproducible diffs.
 * @template T
 * @param {Record<string, T>} record
 * @returns {Record<string, T>}
 */
function sortObjectKeys(record) {
  const sorted = {};
  for (const key of Object.keys(record).sort()) {
    sorted[key] = record[key];
  }
  return sorted;
}

/**
 * Builds the workbench UI colors dictionary.
 * @param {import('./palettes.mjs').abyssalGalleon} palette
 * @returns {Record<string, string>}
 */
function buildColors(palette) {
  const { meta, surfaces, text, accents, syntax, ansi } = palette;
  const isHC = meta.type === 'hcDark';
  const transparent = '#00000000';
  const subtleHover = withAlpha(text.primary, isHC ? 0.14 : 0.06);
  const softOverlay = withAlpha(text.primary, isHC ? 0.18 : 0.09);

  const colors = {
    // Base & Focus
    foreground: text.primary,
    disabledForeground: withAlpha(text.muted, 0.7),
    focusBorder: accents.primary,
    'selection.background': withAlpha(accents.primary, isHC ? 0.48 : 0.35),
    descriptionForeground: text.secondary,
    errorForeground: accents.error,
    'icon.foreground': text.secondary,
    'sash.hoverBorder': accents.primary,
    'widget.shadow': withAlpha(surfaces.void, isHC ? 0.9 : 0.65),
    'widget.border': isHC ? surfaces.border : surfaces.borderSubtle,

    // Title Bar & Command Center
    'titleBar.activeBackground': surfaces.void,
    'titleBar.activeForeground': text.secondary,
    'titleBar.inactiveBackground': surfaces.void,
    'titleBar.inactiveForeground': text.muted,
    'titleBar.border': isHC ? surfaces.border : surfaces.borderSubtle,
    'commandCenter.foreground': text.secondary,
    'commandCenter.activeForeground': text.primary,
    'commandCenter.background': surfaces.surface,
    'commandCenter.activeBackground': surfaces.overlay,
    'commandCenter.border': surfaces.borderSubtle,
    'commandCenter.activeBorder': isHC ? surfaces.border : withAlpha(accents.primary, 0.6),
    'commandCenter.inactiveForeground': text.muted,
    'commandCenter.inactiveBorder': surfaces.borderSubtle,

    // Menus
    'menubar.selectionForeground': text.primary,
    'menubar.selectionBackground': subtleHover,
    'menubar.selectionBorder': isHC ? surfaces.border : transparent,
    'menu.foreground': text.primary,
    'menu.background': surfaces.surface,
    'menu.selectionForeground': text.primary,
    'menu.selectionBackground': surfaces.overlay,
    'menu.selectionBorder': isHC ? surfaces.border : transparent,
    'menu.separatorBackground': surfaces.border,
    'menu.border': isHC ? surfaces.border : surfaces.borderSubtle,

    // Activity Bar & Profile Badge
    'activityBar.background': surfaces.void,
    'activityBar.foreground': text.primary,
    'activityBar.inactiveForeground': text.muted,
    'activityBar.border': isHC ? surfaces.border : surfaces.borderSubtle,
    'activityBar.activeBorder': accents.primary,
    'activityBar.activeBackground': withAlpha(accents.primary, 0.12),
    'activityBar.activeFocusBorder': accents.secondary,
    'activityBar.dropBorder': accents.primary,
    'activityBarBadge.background': accents.primary,
    'activityBarBadge.foreground': text.inverse,
    'activityBarTop.foreground': text.primary,
    'activityBarTop.activeBorder': accents.primary,
    'activityBarTop.activeBackground': withAlpha(accents.primary, 0.12),
    'activityBarTop.inactiveForeground': text.muted,
    'activityBarTop.dropBorder': accents.primary,
    'profileBadge.background': accents.primary,
    'profileBadge.foreground': text.inverse,

    // Side Bar & Sticky Scroll
    'sideBar.background': surfaces.mantle,
    'sideBar.foreground': text.secondary,
    'sideBar.border': isHC ? surfaces.border : surfaces.borderSubtle,
    'sideBar.dropBackground': withAlpha(accents.primary, 0.16),
    'sideBarTitle.foreground': text.primary,
    'sideBarSectionHeader.background': surfaces.mantle,
    'sideBarSectionHeader.foreground': text.primary,
    'sideBarSectionHeader.border': surfaces.borderSubtle,
    'sideBarStickyScroll.background': surfaces.mantle,
    'sideBarStickyScroll.border': surfaces.borderSubtle,
    'sideBarStickyScroll.shadow': withAlpha(surfaces.void, 0.5),

    // Badges
    'badge.background': accents.primary,
    'badge.foreground': text.inverse,

    // Editor Groups & Tabs
    'editorGroup.border': isHC ? surfaces.border : surfaces.borderSubtle,
    'editorGroup.dropBackground': withAlpha(accents.primary, 0.18),
    'editorGroup.emptyBackground': surfaces.void,
    'editorGroup.focusedEmptyBorder': accents.primary,
    'editorGroupHeader.tabsBackground': surfaces.void,
    'editorGroupHeader.tabsBorder': isHC ? surfaces.border : surfaces.borderSubtle,
    'editorGroupHeader.noTabsBackground': surfaces.void,
    'editorGroupHeader.border': surfaces.borderSubtle,
    'tab.activeBackground': surfaces.base,
    'tab.activeForeground': text.primary,
    'tab.activeBorder': surfaces.base,
    'tab.activeBorderTop': accents.primary,
    'tab.activeModifiedBorder': accents.warning,
    'tab.inactiveBackground': surfaces.void,
    'tab.inactiveForeground': text.muted,
    'tab.inactiveModifiedBorder': withAlpha(accents.warning, 0.6),
    'tab.unfocusedActiveBackground': surfaces.base,
    'tab.unfocusedActiveForeground': text.secondary,
    'tab.unfocusedActiveBorder': surfaces.base,
    'tab.unfocusedActiveBorderTop': surfaces.border,
    'tab.unfocusedInactiveBackground': surfaces.void,
    'tab.unfocusedInactiveForeground': withAlpha(text.muted, 0.75),
    'tab.hoverBackground': surfaces.mantle,
    'tab.hoverForeground': text.primary,
    'tab.border': isHC ? surfaces.borderSubtle : transparent,
    'tab.lastPinnedBorder': surfaces.border,
    'tab.selectedBackground': surfaces.surface,
    'tab.selectedForeground': text.primary,
    'tab.selectedBorderTop': accents.secondary,
    'tab.dragAndDropBorder': accents.primary,

    // Breadcrumbs
    'breadcrumb.background': surfaces.base,
    'breadcrumb.foreground': text.muted,
    'breadcrumb.focusForeground': text.primary,
    'breadcrumb.activeSelectionForeground': text.primary,
    'breadcrumbPicker.background': surfaces.surface,

    // Editor Core (base === gutter background for seamless canvas)
    'editor.background': surfaces.base,
    'editor.foreground': text.primary,
    'editorGutter.background': surfaces.base,
    'editorGutter.modifiedBackground': accents.info,
    'editorGutter.addedBackground': accents.success,
    'editorGutter.deletedBackground': accents.error,
    'editorGutter.commentRangeForeground': text.muted,
    'editorGutter.foldingControlForeground': text.muted,
    'editorLineNumber.foreground': text.muted,
    'editorLineNumber.activeForeground': text.primary,
    'editorLineNumber.dimmedForeground': withAlpha(text.muted, 0.55),
    'editorCursor.foreground': accents.secondary,
    'editorCursor.background': surfaces.base,
    'editor.selectionBackground': withAlpha(accents.primary, isHC ? 0.42 : 0.28),
    'editor.inactiveSelectionBackground': withAlpha(accents.primary, isHC ? 0.24 : 0.14),
    'editor.selectionHighlightBackground': withAlpha(accents.info, isHC ? 0.28 : 0.16),
    'editor.selectionHighlightBorder': withAlpha(accents.info, isHC ? 0.85 : 0.35),
    'editor.wordHighlightBackground': withAlpha(accents.info, isHC ? 0.26 : 0.15),
    'editor.wordHighlightBorder': isHC ? accents.info : transparent,
    'editor.wordHighlightStrongBackground': withAlpha(accents.success, isHC ? 0.28 : 0.18),
    'editor.wordHighlightStrongBorder': isHC ? accents.success : transparent,
    'editor.findMatchBackground': withAlpha(accents.secondary, isHC ? 0.5 : 0.35),
    'editor.findMatchBorder': accents.secondary,
    'editor.findMatchHighlightBackground': withAlpha(accents.secondary, isHC ? 0.3 : 0.18),
    'editor.findMatchHighlightBorder': isHC ? withAlpha(accents.secondary, 0.7) : transparent,
    'editor.findRangeHighlightBackground': withAlpha(accents.primary, 0.12),
    'editor.findRangeHighlightBorder': transparent,
    'editor.hoverHighlightBackground': withAlpha(accents.primary, 0.16),
    'editor.lineHighlightBackground': withAlpha(text.primary, isHC ? 0.08 : 0.045),
    'editor.lineHighlightBorder': isHC ? surfaces.borderSubtle : transparent,
    'editor.rangeHighlightBackground': withAlpha(accents.primary, 0.1),
    'editor.rangeHighlightBorder': transparent,
    'editor.foldBackground': withAlpha(accents.primary, 0.1),
    'editor.snippetTabstopHighlightBackground': withAlpha(accents.primary, 0.16),
    'editor.snippetTabstopHighlightBorder': withAlpha(accents.primary, 0.55),
    'editor.snippetFinalTabstopHighlightBackground': withAlpha(accents.success, 0.16),
    'editor.snippetFinalTabstopHighlightBorder': accents.success,
    'editorLink.activeForeground': accents.info,
    'editorWhitespace.foreground': withAlpha(text.muted, isHC ? 0.45 : 0.26),
    'editorRuler.foreground': withAlpha(surfaces.border, isHC ? 0.9 : 0.6),
    'editorCodeLens.foreground': text.muted,
    'editorGhostText.foreground': withAlpha(text.muted, 0.8),
    'editorInlayHint.foreground': text.muted,
    'editorInlayHint.background': withAlpha(surfaces.overlay, isHC ? 0.9 : 0.65),
    'editorInlayHint.typeForeground': syntax.type,
    'editorInlayHint.typeBackground': withAlpha(surfaces.overlay, isHC ? 0.9 : 0.65),
    'editorInlayHint.parameterForeground': syntax.parameter,
    'editorInlayHint.parameterBackground': withAlpha(surfaces.overlay, isHC ? 0.9 : 0.65),
    'editorStickyScroll.background': surfaces.base,
    'editorStickyScroll.border': isHC ? surfaces.border : surfaces.borderSubtle,
    'editorStickyScroll.shadow': withAlpha(surfaces.void, 0.55),
    'editorStickyScrollHover.background': surfaces.surface,
    'editorStickyScrollGutter.background': surfaces.base,
    'editorUnicodeHighlight.border': accents.warning,
    'editorUnicodeHighlight.background': withAlpha(accents.warning, 0.12),

    // Indent Guides (modern numbered keys only)
    'editorIndentGuide.background1': withAlpha(text.muted, isHC ? 0.36 : 0.18),
    'editorIndentGuide.background2': withAlpha(text.muted, isHC ? 0.34 : 0.16),
    'editorIndentGuide.background3': withAlpha(text.muted, isHC ? 0.32 : 0.14),
    'editorIndentGuide.background4': withAlpha(text.muted, isHC ? 0.3 : 0.13),
    'editorIndentGuide.background5': withAlpha(text.muted, isHC ? 0.28 : 0.12),
    'editorIndentGuide.background6': withAlpha(text.muted, isHC ? 0.26 : 0.11),
    'editorIndentGuide.activeBackground1': withAlpha(accents.primary, 0.72),
    'editorIndentGuide.activeBackground2': withAlpha(syntax.keyword, 0.72),
    'editorIndentGuide.activeBackground3': withAlpha(accents.info, 0.72),
    'editorIndentGuide.activeBackground4': withAlpha(accents.success, 0.72),
    'editorIndentGuide.activeBackground5': withAlpha(accents.secondary, 0.72),
    'editorIndentGuide.activeBackground6': withAlpha(syntax.control, 0.72),

    // Bracket Pair Colorization & Guides
    'editorBracketMatch.background': withAlpha(accents.primary, 0.2),
    'editorBracketMatch.border': accents.primary,
    'editorBracketHighlight.foreground1': syntax.class,
    'editorBracketHighlight.foreground2': syntax.keyword,
    'editorBracketHighlight.foreground3': syntax.type,
    'editorBracketHighlight.foreground4': syntax.string,
    'editorBracketHighlight.foreground5': syntax.function,
    'editorBracketHighlight.foreground6': syntax.parameter,
    'editorBracketHighlight.unexpectedBracket.foreground': accents.error,
    'editorBracketPairGuide.background1': withAlpha(syntax.class, 0.25),
    'editorBracketPairGuide.background2': withAlpha(syntax.keyword, 0.25),
    'editorBracketPairGuide.background3': withAlpha(syntax.type, 0.25),
    'editorBracketPairGuide.background4': withAlpha(syntax.string, 0.25),
    'editorBracketPairGuide.background5': withAlpha(syntax.function, 0.25),
    'editorBracketPairGuide.background6': withAlpha(syntax.parameter, 0.25),
    'editorBracketPairGuide.activeBackground1': withAlpha(syntax.class, 0.8),
    'editorBracketPairGuide.activeBackground2': withAlpha(syntax.keyword, 0.8),
    'editorBracketPairGuide.activeBackground3': withAlpha(syntax.type, 0.8),
    'editorBracketPairGuide.activeBackground4': withAlpha(syntax.string, 0.8),
    'editorBracketPairGuide.activeBackground5': withAlpha(syntax.function, 0.8),
    'editorBracketPairGuide.activeBackground6': withAlpha(syntax.parameter, 0.8),

    // Overview Ruler
    'editorOverviewRuler.background': transparent,
    'editorOverviewRuler.border': isHC ? surfaces.border : surfaces.borderSubtle,
    'editorOverviewRuler.findMatchForeground': withAlpha(accents.secondary, 0.8),
    'editorOverviewRuler.selectionHighlightForeground': withAlpha(accents.info, 0.7),
    'editorOverviewRuler.wordHighlightForeground': withAlpha(accents.info, 0.75),
    'editorOverviewRuler.wordHighlightStrongForeground': withAlpha(accents.success, 0.8),
    'editorOverviewRuler.modifiedForeground': withAlpha(accents.info, 0.85),
    'editorOverviewRuler.addedForeground': withAlpha(accents.success, 0.85),
    'editorOverviewRuler.deletedForeground': withAlpha(accents.error, 0.85),
    'editorOverviewRuler.errorForeground': accents.error,
    'editorOverviewRuler.warningForeground': accents.warning,
    'editorOverviewRuler.infoForeground': accents.info,
    'editorOverviewRuler.bracketMatchForeground': accents.primary,
    'editorOverviewRuler.currentContentForeground': accents.success,
    'editorOverviewRuler.incomingContentForeground': accents.info,
    'editorOverviewRuler.commonContentForeground': text.muted,

    // Minimap
    'minimap.background': surfaces.base,
    'minimap.findMatchHighlight': withAlpha(accents.secondary, 0.7),
    'minimap.selectionHighlight': withAlpha(accents.primary, 0.6),
    'minimap.selectionOccurrenceHighlight': withAlpha(accents.info, 0.5),
    'minimap.errorHighlight': accents.error,
    'minimap.warningHighlight': accents.warning,
    'minimap.infoHighlight': accents.info,
    'minimapGutter.addedBackground': accents.success,
    'minimapGutter.modifiedBackground': accents.info,
    'minimapGutter.deletedBackground': accents.error,
    'minimapSlider.background': withAlpha(text.muted, 0.16),
    'minimapSlider.hoverBackground': withAlpha(text.muted, 0.28),
    'minimapSlider.activeBackground': withAlpha(accents.primary, 0.35),

    // Diagnostics & Markers
    'editorError.foreground': accents.error,
    'editorError.background': transparent,
    'editorError.border': isHC ? accents.error : transparent,
    'editorWarning.foreground': accents.warning,
    'editorWarning.background': transparent,
    'editorWarning.border': isHC ? accents.warning : transparent,
    'editorInfo.foreground': accents.info,
    'editorInfo.background': transparent,
    'editorInfo.border': isHC ? accents.info : transparent,
    'editorHint.foreground': accents.success,
    'editorHint.border': transparent,
    'problemsErrorIcon.foreground': accents.error,
    'problemsWarningIcon.foreground': accents.warning,
    'problemsInfoIcon.foreground': accents.info,
    'editorMarkerNavigation.background': surfaces.surface,
    'editorMarkerNavigationError.background': accents.error,
    'editorMarkerNavigationWarning.background': accents.warning,
    'editorMarkerNavigationInfo.background': accents.info,
    'editorMarkerNavigationError.headerBackground': withAlpha(accents.error, 0.18),
    'editorMarkerNavigationWarning.headerBackground': withAlpha(accents.warning, 0.18),
    'editorMarkerNavigationInfo.headerBackground': withAlpha(accents.info, 0.18),

    // Diff, Multi-Diff & Merge Editor
    'diffEditor.border': surfaces.borderSubtle,
    'diffEditor.insertedTextBackground': withAlpha(syntax.diffAdded, isHC ? 0.26 : 0.14),
    'diffEditor.insertedLineBackground': withAlpha(syntax.diffAdded, isHC ? 0.18 : 0.1),
    'diffEditor.removedTextBackground': withAlpha(syntax.diffDeleted, isHC ? 0.26 : 0.14),
    'diffEditor.removedLineBackground': withAlpha(syntax.diffDeleted, isHC ? 0.18 : 0.1),
    'diffEditor.diagonalFill': withAlpha(surfaces.border, 0.65),
    'diffEditor.unchangedRegionBackground': surfaces.mantle,
    'diffEditor.unchangedRegionForeground': text.muted,
    'diffEditor.unchangedCodeBackground': withAlpha(surfaces.mantle, 0.6),
    'diffEditorGutter.insertedLineBackground': withAlpha(syntax.diffAdded, 0.22),
    'diffEditorGutter.removedLineBackground': withAlpha(syntax.diffDeleted, 0.22),
    'diffEditorOverview.insertedForeground': withAlpha(syntax.diffAdded, 0.75),
    'diffEditorOverview.removedForeground': withAlpha(syntax.diffDeleted, 0.75),
    'multiDiffEditor.headerBackground': surfaces.mantle,
    'multiDiffEditor.background': surfaces.base,
    'multiDiffEditor.border': surfaces.borderSubtle,
    'merge.currentHeaderBackground': withAlpha(syntax.diffAdded, 0.35),
    'merge.currentContentBackground': withAlpha(syntax.diffAdded, 0.14),
    'merge.incomingHeaderBackground': withAlpha(syntax.diffModified, 0.35),
    'merge.incomingContentBackground': withAlpha(syntax.diffModified, 0.14),
    'merge.commonHeaderBackground': withAlpha(text.muted, 0.28),
    'merge.commonContentBackground': withAlpha(text.muted, 0.12),
    'mergeEditor.change.background': withAlpha(syntax.diffModified, 0.14),
    'mergeEditor.change.word.background': withAlpha(syntax.diffModified, 0.28),
    'mergeEditor.conflict.unhandledUnfocused.border': withAlpha(accents.warning, 0.6),
    'mergeEditor.conflict.unhandledFocused.border': accents.warning,
    'mergeEditor.conflict.handledUnfocused.border': withAlpha(accents.success, 0.6),
    'mergeEditor.conflict.handledFocused.border': accents.success,

    // Widgets, Suggest, Hover, Peek & Quick Input
    'editorWidget.background': surfaces.surface,
    'editorWidget.foreground': text.primary,
    'editorWidget.border': isHC ? surfaces.border : surfaces.borderSubtle,
    'editorWidget.resizeBorder': accents.primary,
    'editorSuggestWidget.background': surfaces.surface,
    'editorSuggestWidget.border': isHC ? surfaces.border : surfaces.borderSubtle,
    'editorSuggestWidget.foreground': text.primary,
    'editorSuggestWidget.highlightForeground': accents.primary,
    'editorSuggestWidget.focusHighlightForeground': accents.secondary,
    'editorSuggestWidget.selectedBackground': surfaces.overlay,
    'editorSuggestWidget.selectedForeground': text.primary,
    'editorHoverWidget.background': surfaces.surface,
    'editorHoverWidget.foreground': text.primary,
    'editorHoverWidget.border': isHC ? surfaces.border : surfaces.borderSubtle,
    'editorHoverWidget.statusBarBackground': surfaces.mantle,
    'peekView.border': accents.primary,
    'peekViewEditor.background': surfaces.mantle,
    'peekViewEditorGutter.background': surfaces.mantle,
    'peekViewEditor.matchHighlightBackground': withAlpha(accents.secondary, 0.3),
    'peekViewEditor.matchHighlightBorder': accents.secondary,
    'peekViewResult.background': surfaces.surface,
    'peekViewResult.fileForeground': text.primary,
    'peekViewResult.lineForeground': text.secondary,
    'peekViewResult.matchHighlightBackground': withAlpha(accents.secondary, 0.3),
    'peekViewResult.selectionBackground': surfaces.overlay,
    'peekViewResult.selectionForeground': text.primary,
    'peekViewTitle.background': surfaces.void,
    'peekViewTitleDescription.foreground': text.muted,
    'peekViewTitleLabel.foreground': text.primary,
    'quickInput.background': surfaces.surface,
    'quickInput.foreground': text.primary,
    'quickInputList.focusBackground': surfaces.overlay,
    'quickInputList.focusForeground': text.primary,
    'quickInputList.focusIconForeground': accents.primary,
    'quickInputTitle.background': surfaces.mantle,
    'pickerGroup.border': surfaces.borderSubtle,
    'pickerGroup.foreground': accents.primary,
    'keybindingLabel.background': surfaces.overlay,
    'keybindingLabel.foreground': text.primary,
    'keybindingLabel.border': surfaces.border,
    'keybindingLabel.bottomBorder': surfaces.border,

    // Buttons, Inputs, Dropdowns, Checkboxes & Lists
    'button.background': accents.primary,
    'button.foreground': text.inverse,
    'button.hoverBackground': mix(accents.primary, '#FFFFFF', 0.14),
    'button.border': isHC ? surfaces.border : transparent,
    'button.secondaryBackground': surfaces.overlay,
    'button.secondaryForeground': text.primary,
    'button.secondaryHoverBackground': mix(surfaces.overlay, text.primary, 0.1),
    'extensionButton.background': accents.primary,
    'extensionButton.foreground': text.inverse,
    'extensionButton.hoverBackground': mix(accents.primary, '#FFFFFF', 0.14),
    'input.background': surfaces.void,
    'input.foreground': text.primary,
    'input.border': isHC ? surfaces.border : surfaces.borderSubtle,
    'input.placeholderForeground': text.muted,
    'inputOption.activeBackground': withAlpha(accents.primary, 0.25),
    'inputOption.activeBorder': accents.primary,
    'inputOption.activeForeground': text.primary,
    'inputValidation.infoBackground': withAlpha(accents.info, 0.14),
    'inputValidation.infoBorder': accents.info,
    'inputValidation.infoForeground': text.primary,
    'inputValidation.warningBackground': withAlpha(accents.warning, 0.14),
    'inputValidation.warningBorder': accents.warning,
    'inputValidation.warningForeground': text.primary,
    'inputValidation.errorBackground': withAlpha(accents.error, 0.14),
    'inputValidation.errorBorder': accents.error,
    'inputValidation.errorForeground': text.primary,
    'dropdown.background': surfaces.surface,
    'dropdown.listBackground': surfaces.surface,
    'dropdown.foreground': text.primary,
    'dropdown.border': isHC ? surfaces.border : surfaces.borderSubtle,
    'checkbox.background': surfaces.void,
    'checkbox.foreground': accents.primary,
    'checkbox.border': isHC ? surfaces.border : surfaces.borderSubtle,
    'list.activeSelectionBackground': surfaces.overlay,
    'list.activeSelectionForeground': text.primary,
    'list.activeSelectionIconForeground': accents.primary,
    'list.inactiveSelectionBackground': withAlpha(surfaces.overlay, 0.72),
    'list.inactiveSelectionForeground': text.primary,
    'list.hoverBackground': subtleHover,
    'list.hoverForeground': text.primary,
    'list.focusBackground': surfaces.overlay,
    'list.focusForeground': text.primary,
    'list.focusOutline': isHC ? accents.primary : withAlpha(accents.primary, 0.7),
    'list.dropBackground': withAlpha(accents.primary, 0.18),
    'list.highlightForeground': accents.primary,
    'list.focusHighlightForeground': accents.secondary,
    'list.errorForeground': accents.error,
    'list.warningForeground': accents.warning,
    'list.deemphasizedForeground': text.muted,
    'list.invalidItemForeground': accents.error,
    'listFilterWidget.background': surfaces.surface,
    'listFilterWidget.outline': accents.primary,
    'listFilterWidget.noMatchesOutline': accents.error,
    'tree.indentGuidesStroke': isHC ? surfaces.borderSubtle : withAlpha(text.muted, 0.35),
    'tree.inactiveIndentGuidesStroke': withAlpha(text.muted, 0.18),
    'toolbar.hoverBackground': subtleHover,
    'toolbar.activeBackground': softOverlay,
    'actionBar.toggledBackground': withAlpha(accents.primary, 0.22),

    // Panel & Integrated Terminal
    'panel.background': surfaces.mantle,
    'panel.border': isHC ? surfaces.border : surfaces.borderSubtle,
    'panel.dropBorder': accents.primary,
    'panelTitle.activeBorder': accents.primary,
    'panelTitle.activeForeground': text.primary,
    'panelTitle.inactiveForeground': text.muted,
    'panelSection.border': surfaces.borderSubtle,
    'panelSectionHeader.background': surfaces.mantle,
    'panelSectionHeader.foreground': text.primary,
    'panelStickyScroll.background': surfaces.mantle,
    'panelStickyScroll.border': surfaces.borderSubtle,
    'panelStickyScroll.shadow': withAlpha(surfaces.void, 0.5),
    'terminal.background': surfaces.void,
    'terminal.foreground': text.primary,
    'terminal.border': isHC ? surfaces.border : surfaces.borderSubtle,
    'terminal.selectionBackground': withAlpha(accents.primary, isHC ? 0.44 : 0.3),
    'terminal.inactiveSelectionBackground': withAlpha(accents.primary, 0.18),
    'terminal.findMatchBackground': withAlpha(accents.secondary, 0.36),
    'terminal.findMatchBorder': accents.secondary,
    'terminal.findMatchHighlightBackground': withAlpha(accents.secondary, 0.2),
    'terminalCursor.foreground': accents.secondary,
    'terminalCursor.background': surfaces.void,
    'terminalStickyScroll.background': surfaces.void,
    'terminalStickyScroll.border': surfaces.borderSubtle,
    'terminalStickyScrollHover.background': surfaces.surface,
    'terminalCommandDecoration.defaultBackground': text.muted,
    'terminalCommandDecoration.successBackground': accents.success,
    'terminalCommandDecoration.errorBackground': accents.error,
    'terminal.ansiBlack': ansi.black,
    'terminal.ansiRed': ansi.red,
    'terminal.ansiGreen': ansi.green,
    'terminal.ansiYellow': ansi.yellow,
    'terminal.ansiBlue': ansi.blue,
    'terminal.ansiMagenta': ansi.magenta,
    'terminal.ansiCyan': ansi.cyan,
    'terminal.ansiWhite': ansi.white,
    'terminal.ansiBrightBlack': ansi.brightBlack,
    'terminal.ansiBrightRed': ansi.brightRed,
    'terminal.ansiBrightGreen': ansi.brightGreen,
    'terminal.ansiBrightYellow': ansi.brightYellow,
    'terminal.ansiBrightBlue': ansi.brightBlue,
    'terminal.ansiBrightMagenta': ansi.brightMagenta,
    'terminal.ansiBrightCyan': ansi.brightCyan,
    'terminal.ansiBrightWhite': ansi.brightWhite,

    // Status Bar
    'statusBar.background': surfaces.void,
    'statusBar.foreground': text.secondary,
    'statusBar.border': isHC ? surfaces.border : surfaces.borderSubtle,
    'statusBar.debuggingBackground': accents.secondary,
    'statusBar.debuggingForeground': text.inverse,
    'statusBar.noFolderBackground': surfaces.void,
    'statusBar.noFolderForeground': text.secondary,
    'statusBar.focusBorder': accents.primary,
    'statusBarItem.hoverBackground': subtleHover,
    'statusBarItem.hoverForeground': text.primary,
    'statusBarItem.activeBackground': softOverlay,
    'statusBarItem.remoteBackground': accents.primary,
    'statusBarItem.remoteForeground': text.inverse,
    'statusBarItem.remoteHoverBackground': mix(accents.primary, '#FFFFFF', 0.14),
    'statusBarItem.remoteHoverForeground': text.inverse,
    'statusBarItem.errorBackground': accents.error,
    'statusBarItem.errorForeground': text.inverse,
    'statusBarItem.warningBackground': accents.warning,
    'statusBarItem.warningForeground': text.inverse,
    'statusBarItem.offlineBackground': surfaces.overlay,
    'statusBarItem.offlineForeground': text.primary,

    // Notifications, Progress & Scrollbars
    'notifications.background': surfaces.surface,
    'notifications.foreground': text.primary,
    'notifications.border': isHC ? surfaces.border : surfaces.borderSubtle,
    'notificationCenter.border': isHC ? surfaces.border : surfaces.borderSubtle,
    'notificationCenterHeader.background': surfaces.mantle,
    'notificationCenterHeader.foreground': text.primary,
    'notificationToast.border': isHC ? surfaces.border : surfaces.borderSubtle,
    'notificationsErrorIcon.foreground': accents.error,
    'notificationsWarningIcon.foreground': accents.warning,
    'notificationsInfoIcon.foreground': accents.info,
    'progressBar.background': accents.primary,
    'scrollbar.shadow': withAlpha(surfaces.void, 0.75),
    'scrollbarSlider.background': withAlpha(text.muted, isHC ? 0.42 : 0.22),
    'scrollbarSlider.hoverBackground': withAlpha(text.muted, isHC ? 0.6 : 0.36),
    'scrollbarSlider.activeBackground': withAlpha(accents.primary, 0.55),

    // Git Decorations
    'gitDecoration.addedResourceForeground': accents.success,
    'gitDecoration.modifiedResourceForeground': accents.info,
    'gitDecoration.deletedResourceForeground': accents.error,
    'gitDecoration.renamedResourceForeground': syntax.interface,
    'gitDecoration.untrackedResourceForeground': accents.success,
    'gitDecoration.ignoredResourceForeground': text.muted,
    'gitDecoration.stageModifiedResourceForeground': accents.info,
    'gitDecoration.stageDeletedResourceForeground': accents.error,
    'gitDecoration.submoduleResourceForeground': syntax.constant,
    'gitDecoration.conflictingResourceForeground': accents.warning,

    // Debug, Testing & Symbols
    'debugToolBar.background': surfaces.surface,
    'debugToolBar.border': isHC ? surfaces.border : surfaces.borderSubtle,
    'debugExceptionWidget.background': surfaces.surface,
    'debugExceptionWidget.border': accents.error,
    'debugIcon.breakpointForeground': accents.error,
    'debugIcon.breakpointDisabledForeground': text.muted,
    'debugIcon.startForeground': accents.success,
    'debugIcon.pauseForeground': accents.warning,
    'debugIcon.stopForeground': accents.error,
    'debugIcon.restartForeground': accents.success,
    'debugIcon.stepOverForeground': accents.info,
    'debugIcon.stepIntoForeground': accents.info,
    'debugIcon.stepOutForeground': accents.info,
    'debugConsole.infoForeground': accents.info,
    'debugConsole.warningForeground': accents.warning,
    'debugConsole.errorForeground': accents.error,
    'debugConsole.sourceForeground': text.secondary,
    'debugTokenExpression.name': syntax.property,
    'debugTokenExpression.value': text.primary,
    'debugTokenExpression.string': syntax.string,
    'debugTokenExpression.boolean': syntax.constant,
    'debugTokenExpression.number': syntax.number,
    'debugTokenExpression.error': accents.error,
    'testing.iconPassed': accents.success,
    'testing.iconFailed': accents.error,
    'testing.iconErrored': accents.error,
    'testing.iconQueued': accents.warning,
    'testing.iconSkipped': text.muted,
    'testing.iconUnset': text.muted,
    'testing.runAction': accents.success,
    'testing.peekBorder': accents.error,
    'symbolIcon.classForeground': syntax.class,
    'symbolIcon.interfaceForeground': syntax.interface,
    'symbolIcon.functionForeground': syntax.function,
    'symbolIcon.methodForeground': syntax.method,
    'symbolIcon.propertyForeground': syntax.property,
    'symbolIcon.variableForeground': syntax.variable,
    'symbolIcon.constantForeground': syntax.constant,
    'symbolIcon.stringForeground': syntax.string,
    'symbolIcon.numberForeground': syntax.number,
    'symbolIcon.keywordForeground': syntax.keyword,
    'symbolIcon.enumForeground': syntax.type,
    'symbolIcon.enumMemberForeground': syntax.constant,
    'symbolIcon.structForeground': syntax.class,
    'symbolIcon.namespaceForeground': syntax.type,

    // Chat & Inline Chat
    'chat.requestBackground': withAlpha(surfaces.surface, 0.7),
    'chat.requestBorder': surfaces.borderSubtle,
    'chat.avatarBackground': surfaces.overlay,
    'chat.avatarForeground': accents.primary,
    'chat.slashCommandBackground': withAlpha(accents.primary, 0.2),
    'chat.slashCommandForeground': accents.primary,
    'inlineChat.background': surfaces.surface,
    'inlineChat.border': isHC ? surfaces.border : accents.primary,
    'inlineChat.shadow': withAlpha(surfaces.void, 0.6),
    'inlineChat.regionHighlight': withAlpha(accents.primary, 0.14),
    'inlineChatInput.background': surfaces.void,
    'inlineChatInput.border': surfaces.borderSubtle,
    'inlineChatInput.focusBorder': accents.primary,
    'inlineChatInput.placeholderForeground': text.muted,
    'inlineChatDiff.inserted': withAlpha(syntax.diffAdded, 0.18),
    'inlineChatDiff.removed': withAlpha(syntax.diffDeleted, 0.18),

    // Notebooks, Settings, Charts & Text
    'notebook.editorBackground': surfaces.base,
    'notebook.cellBorderColor': surfaces.borderSubtle,
    'notebook.focusedCellBorder': accents.primary,
    'notebook.cellEditorBackground': surfaces.mantle,
    'notebook.outputContainerBackgroundColor': surfaces.mantle,
    'notebook.selectedCellBackground': withAlpha(surfaces.surface, 0.6),
    'settings.headerForeground': text.primary,
    'settings.modifiedItemIndicator': accents.secondary,
    'settings.focusedRowBackground': withAlpha(text.primary, 0.04),
    'settings.dropdownBackground': surfaces.surface,
    'settings.dropdownForeground': text.primary,
    'settings.dropdownBorder': isHC ? surfaces.border : surfaces.borderSubtle,
    'settings.checkboxBackground': surfaces.void,
    'settings.checkboxForeground': accents.primary,
    'settings.checkboxBorder': isHC ? surfaces.border : surfaces.borderSubtle,
    'settings.textInputBackground': surfaces.void,
    'settings.textInputForeground': text.primary,
    'settings.textInputBorder': isHC ? surfaces.border : surfaces.borderSubtle,
    'settings.numberInputBackground': surfaces.void,
    'settings.numberInputForeground': text.primary,
    'settings.numberInputBorder': isHC ? surfaces.border : surfaces.borderSubtle,
    'charts.foreground': text.primary,
    'charts.lines': text.muted,
    'charts.red': accents.error,
    'charts.blue': accents.info,
    'charts.yellow': accents.warning,
    'charts.orange': syntax.parameter,
    'charts.green': accents.success,
    'charts.purple': syntax.keyword,
    'walkThrough.embeddedEditorBackground': surfaces.mantle,
    'textBlockQuote.background': surfaces.surface,
    'textBlockQuote.border': accents.primary,
    'textCodeBlock.background': surfaces.mantle,
    'textLink.foreground': accents.info,
    'textLink.activeForeground': mix(accents.info, '#FFFFFF', 0.2),
    'textPreformat.foreground': syntax.string,
    'textPreformat.background': surfaces.surface,
    'textSeparator.foreground': surfaces.border,
  };

  if (isHC) {
    colors.contrastBorder = surfaces.borderSubtle;
    colors.contrastActiveBorder = accents.primary;
  }

  return sortObjectKeys(colors);
}

/**
 * Builds comprehensive semantic highlighting rules aligned with LSP/VS Code semantic token types.
 * @param {import('./palettes.mjs').abyssalGalleon} palette
 * @returns {Record<string, string | Record<string, string | boolean>>}
 */
function buildSemanticTokenColors(palette) {
  const { syntax } = palette;
  const rules = {
    namespace: { foreground: syntax.namespace },
    module: { foreground: syntax.namespace },
    package: { foreground: syntax.namespace },
    class: { foreground: syntax.class },
    'class.declaration': { foreground: syntax.class, bold: true },
    'class.defaultLibrary': { foreground: syntax.class, italic: true },
    struct: { foreground: syntax.class },
    interface: { foreground: syntax.interface, italic: true },
    enum: { foreground: syntax.type },
    enumMember: { foreground: syntax.constant },
    type: { foreground: syntax.type },
    builtinType: { foreground: syntax.type },
    'type.defaultLibrary': { foreground: syntax.type, italic: true },
    typeParameter: { foreground: syntax.parameter, italic: true },
    function: { foreground: syntax.function },
    'function.declaration': { foreground: syntax.function, bold: true },
    'function.defaultLibrary': { foreground: syntax.method, italic: true },
    method: { foreground: syntax.method },
    'method.declaration': { foreground: syntax.method, bold: true },
    macro: { foreground: syntax.decorator, bold: true },
    decorator: { foreground: syntax.decorator, italic: true },
    lifetime: { foreground: syntax.decorator, italic: true },
    label: { foreground: syntax.decorator },
    variable: { foreground: syntax.variable },
    'variable.readonly': { foreground: syntax.constant },
    'variable.constant': { foreground: syntax.constant },
    'variable.defaultLibrary': { foreground: syntax.constant, italic: true },
    'variable.global': { foreground: syntax.constant },
    parameter: { foreground: syntax.parameter, italic: true },
    property: { foreground: syntax.property },
    'property.readonly': { foreground: syntax.constant },
    'property.declaration': { foreground: syntax.property },
    event: { foreground: syntax.control },
    keyword: { foreground: syntax.keyword },
    modifier: { foreground: syntax.keyword },
    selfKeyword: { foreground: syntax.control, italic: true },
    selfTypeKeyword: { foreground: syntax.control, italic: true },
    operator: { foreground: syntax.operator },
    arithmetic: { foreground: syntax.operator },
    bitwise: { foreground: syntax.operator },
    comparison: { foreground: syntax.operator },
    logical: { foreground: syntax.operator },
    boolean: { foreground: syntax.constant },
    string: { foreground: syntax.string },
    escapeSequence: { foreground: syntax.escape },
    formatSpecifier: { foreground: syntax.escape },
    number: { foreground: syntax.number },
    regexp: { foreground: syntax.regex },
    comment: { foreground: syntax.comment, italic: true },
    'comment.documentation': { foreground: syntax.docComment, italic: true },
    '*.deprecated': { strikethrough: true },
    '*.abstract': { italic: true },
    '*.static': { bold: true },
    '*.async': { italic: true },
    '*.unsafe': { underline: true },
  };
  return sortObjectKeys(rules);
}

/**
 * Builds comprehensive, conflict-free polyglot TextMate token color rules covering
 * web, systems, assembly, shaders, hardware, enterprise, dynamic, functional,
 * scientific/math/formulas/LaTeX, databases, IaC/DevOps, docs, diffs, and logs.
 * @param {import('./palettes.mjs').abyssalGalleon} palette
 * @returns {Array<{name: string, scope: string[], settings: Record<string, string>}>}
 */
function buildTokenColors(palette) {
  const { syntax } = palette;
  return [
    // =========================================================================
    // Plain Text & Prose
    // =========================================================================
    {
      name: 'Plain Text & Prose',
      scope: [
        'text',
        'text.plain',
        'meta.paragraph',
        'text.html.markdown',
        'text.tex.latex',
        'text.restructuredtext',
        'text.asciidoc',
      ],
      settings: {
        foreground: syntax.prose,
      },
    },

    // =========================================================================
    // Comments & Documentation Comments
    // =========================================================================
    {
      name: 'Comments',
      scope: [
        'comment',
        'punctuation.definition.comment',
        'unused.comment',
        'wildcard.comment',
        'meta.preprocessor.haskell',
      ],
      settings: {
        foreground: syntax.comment,
        fontStyle: 'italic',
      },
    },
    {
      name: 'Documentation Comments & Docstrings (JSDoc, Javadoc, Rustdoc, Python, XML Docs)',
      scope: [
        'comment.block.documentation',
        'comment.line.documentation',
        'comment.line.triple-slash',
        'comment.block.javadoc',
        'comment.block.rustdoc',
        'comment.line.double-slash.doc',
        'string.quoted.docstring.multi',
        'string.quoted.docstring.multi.python punctuation.definition.string.begin',
        'string.quoted.docstring.multi.python punctuation.definition.string.end',
      ],
      settings: {
        foreground: syntax.docComment,
        fontStyle: 'italic',
      },
    },
    {
      name: 'Documentation Keywords & Tags (@param, @returns, TODO, FIXME)',
      scope: [
        'comment keyword.codetag.notation',
        'comment.block.documentation keyword',
        'comment.block.documentation storage.type.class',
        'comment.block.documentation entity.name.tag',
        'comment.block.javadoc keyword.other.documentation',
      ],
      settings: {
        foreground: syntax.keyword,
        fontStyle: 'bold italic',
      },
    },
    {
      name: 'Documentation Types',
      scope: [
        'comment.block.documentation entity.name.type',
        'comment.block.javadoc variable.parameter.type',
      ],
      settings: {
        foreground: syntax.type,
        fontStyle: 'italic',
      },
    },
    {
      name: 'Documentation Parameters',
      scope: [
        'comment.block.documentation variable',
        'comment.block.javadoc variable.parameter',
      ],
      settings: {
        foreground: syntax.parameter,
        fontStyle: 'italic',
      },
    },

    // =========================================================================
    // Variables, Parameters, Properties & Language Self References
    // =========================================================================
    {
      name: 'Variables',
      scope: [
        'variable',
        'variable.other.readwrite',
        'string constant.other.placeholder',
      ],
      settings: {
        foreground: syntax.variable,
      },
    },
    {
      name: 'Language Variables (this, self, super, cls, arguments)',
      scope: [
        'variable.language',
        'keyword.other.this',
        'variable.parameter.function.language.special',
        'variable.language.self',
        'variable.language.super',
        'variable.language.this',
      ],
      settings: {
        foreground: syntax.control,
        fontStyle: 'italic',
      },
    },
    {
      name: 'Function Parameters',
      scope: [
        'variable.parameter',
        'entity.name.variable.parameter',
        'meta.function.arguments variable.other.php',
        'meta.at-rule.function variable',
        'meta.at-rule.mixin variable',
      ],
      settings: {
        foreground: syntax.parameter,
        fontStyle: 'italic',
      },
    },
    {
      name: 'Properties, Attributes & Fields',
      scope: [
        'variable.other.property',
        'variable.other.object.property',
        'variable.other.member',
        'support.variable.property',
        'meta.object-literal.key',
        'variable.other.readwrite.instance',
      ],
      settings: {
        foreground: syntax.property,
      },
    },

    // =========================================================================
    // Constants, Booleans, Nullish, Enum Members & Numbers
    // =========================================================================
    {
      name: 'Constants, Booleans, Null & Enum Members',
      scope: [
        'constant',
        'constant.language',
        'constant.language.boolean',
        'constant.language.null',
        'constant.language.undefined',
        'support.constant',
        'variable.other.constant',
        'variable.other.enummember',
        'entity.name.constant',
      ],
      settings: {
        foreground: syntax.constant,
      },
    },
    {
      name: 'Numbers, Literals & Units (int, float, hex, bin, octal, scientific, CSS/physical)',
      scope: [
        'constant.numeric',
        'constant.numeric.integer',
        'constant.numeric.float',
        'constant.numeric.hex',
        'constant.numeric.binary',
        'constant.numeric.octal',
        'constant.numeric.decimal',
        'constant.numeric.imaginary',
        'keyword.other.unit',
        'punctuation.separator.numeric',
      ],
      settings: {
        foreground: syntax.number,
      },
    },

    // =========================================================================
    // Strings, Symbols, Escapes, Format Specifiers & Regex
    // =========================================================================
    {
      name: 'Strings, Template Literals & Heredocs',
      scope: [
        'string',
        'string.quoted',
        'string.template',
        'string.unquoted.heredoc',
        'constant.other.symbol',
        'constant.other.key',
        'entity.name.symbol.elixir',
        'constant.language.symbol.elixir',
      ],
      settings: {
        foreground: syntax.string,
      },
    },
    {
      name: 'String Interpolation & Embedded Expressions',
      scope: [
        'punctuation.definition.template-expression.begin',
        'punctuation.definition.template-expression.end',
        'punctuation.definition.interpolation.begin',
        'punctuation.definition.interpolation.end',
        'punctuation.section.embedded.begin',
        'punctuation.section.embedded.end',
        'punctuation.section.embedded',
        'meta.string-contents.quoted.double punctuation.definition.variable',
      ],
      settings: {
        foreground: syntax.control,
      },
    },
    {
      name: 'Escape Sequences & Format Specifiers',
      scope: [
        'constant.character.escape',
        'constant.character.string.escape',
        'constant.character.escape.backslash.regexp',
        'constant.other.placeholder',
        'constant.character.format.placeholder',
        'meta.format-spec.python',
      ],
      settings: {
        foreground: syntax.escape,
      },
    },
    {
      name: 'Regular Expressions',
      scope: [
        'string.regexp',
        'constant.other.character-class.set.regexp',
        'constant.other.character-class.regexp',
        'keyword.operator.quantifier.regexp',
      ],
      settings: {
        foreground: syntax.regex,
      },
    },
    {
      name: 'Regex Groups, Anchors & Lookaheads',
      scope: [
        'punctuation.definition.group.regexp',
        'punctuation.definition.group.capture.regexp',
        'punctuation.definition.group.assertion.regexp',
        'keyword.control.anchor.regexp',
        'keyword.operator.negation.regexp',
        'meta.assertion.look-ahead.regexp',
        'punctuation.definition.character-class.regexp',
      ],
      settings: {
        foreground: syntax.escape,
        fontStyle: 'bold',
      },
    },

    // =========================================================================
    // Equations, Formulas, Mathematics & Scientific Computing
    // =========================================================================
    {
      name: 'Math Equations & Formulas (LaTeX, TeX, Markdown/KaTeX, Typst)',
      scope: [
        'meta.math.block',
        'meta.embedded.math',
        'string.other.math.tex',
        'string.other.math.block.tex',
        'constant.character.math.tex',
        'support.function.math.tex',
        'meta.function.environment.math.latex',
        'keyword.control.equation.latex',
        'support.class.math.block.tex',
        'punctuation.definition.string.begin.tex',
        'punctuation.definition.string.end.tex',
        'markup.math',
        'markup.inline.math',
        'markup.block.math',
        'punctuation.definition.math',
        'meta.math.typst',
        'support.function.math.typst',
      ],
      settings: {
        foreground: syntax.mathEquation,
      },
    },
    {
      name: 'Scientific Formulas & Mathematical Intrinsics (R, MATLAB, Julia, Fortran, Wolfram, Excel)',
      scope: [
        'meta.formula',
        'support.function.math',
        'support.constant.math',
        'keyword.operator.formula',
        'keyword.operator.tilde.r',
        'support.function.builtin.matlab',
        'support.function.math.julia',
        'support.function.intrinsic.fortran',
        'support.function.wolfram',
        'support.function.excel',
      ],
      settings: {
        foreground: syntax.mathEquation,
      },
    },

    // =========================================================================
    // Keywords, Control Flow, Storage, Operators & Punctuation
    // =========================================================================
    {
      name: 'Keywords, Storage & Modifiers',
      scope: [
        'keyword',
        'storage',
        'storage.type',
        'storage.modifier',
        'punctuation.definition.keyword',
        'storage.type.function',
        'storage.type.class',
        'storage.type.struct',
        'storage.type.enum',
        'storage.type.interface',
      ],
      settings: {
        foreground: syntax.keyword,
      },
    },
    {
      name: 'Control Flow Keywords (if, else, match, return, await, async, try, catch, loop)',
      scope: [
        'keyword.control',
        'keyword.control.flow',
        'keyword.control.return',
        'keyword.control.conditional',
        'keyword.control.loop',
        'keyword.control.exception',
        'keyword.control.trycatch',
        'keyword.control.import',
        'keyword.control.export',
        'keyword.control.from',
      ],
      settings: {
        foreground: syntax.control,
      },
    },
    {
      name: 'Keyword "new" & Allocation',
      scope: ['keyword.control.new', 'keyword.operator.new', 'keyword.operator.delete'],
      settings: {
        foreground: syntax.control,
        fontStyle: 'bold',
      },
    },
    {
      name: 'Operators (Arithmetic, Logical, Bitwise, Comparison, Assignment, Arrow, Pipe)',
      scope: [
        'keyword.operator',
        'keyword.operator.arithmetic',
        'keyword.operator.logical',
        'keyword.operator.bitwise',
        'keyword.operator.comparison',
        'keyword.operator.assignment',
        'keyword.operator.relational',
        'keyword.operator.pipe',
        'keyword.operator.arrow',
        'storage.type.function.arrow',
      ],
      settings: {
        foreground: syntax.operator,
      },
    },
    {
      name: 'Punctuation & Delimiters',
      scope: [
        'punctuation',
        'meta.brace.round',
        'meta.brace.square',
        'meta.brace.curly',
        'punctuation.separator',
        'punctuation.terminator',
        'punctuation.accessor',
        'punctuation.definition.parameters',
        'punctuation.definition.block',
      ],
      settings: {
        foreground: syntax.punctuation,
      },
    },

    // =========================================================================
    // Functions, Methods, Constructors, Magic Functions & Decorators
    // =========================================================================
    {
      name: 'Functions & Function Calls',
      scope: [
        'entity.name.function',
        'meta.function-call',
        'meta.function-call.generic',
        'variable.function',
        'support.function',
        'keyword.other.special-method',
      ],
      settings: {
        foreground: syntax.function,
      },
    },
    {
      name: 'Methods, Constructors & Magic/Dunder Functions',
      scope: [
        'entity.name.method',
        'entity.name.function.member',
        'meta.class-method entity.name.function',
        'variable.function.constructor',
        'support.function.any-method',
        'support.function.magic',
        'support.function.magic.python',
        'entity.name.function.constructor',
      ],
      settings: {
        foreground: syntax.method,
      },
    },
    {
      name: 'Decorators, Annotations, Macros, Preprocessor & Lifetimes',
      scope: [
        'meta.decorator',
        'entity.name.function.decorator',
        'punctuation.definition.decorator',
        'storage.type.annotation',
        'meta.annotation',
        'meta.preprocessor',
        'keyword.control.directive',
        'keyword.control.directive.include',
        'keyword.control.directive.define',
        'keyword.control.directive.conditional',
        'entity.name.function.macro',
        'entity.name.function.macro.rust',
        'support.function.macro.rust',
        'storage.modifier.lifetime.rust',
        'entity.name.lifetime.rust',
        'punctuation.definition.lifetime.rust',
        'meta.attribute.rust',
      ],
      settings: {
        foreground: syntax.decorator,
        fontStyle: 'italic',
      },
    },

    // =========================================================================
    // Classes, Structs, Types, Interfaces, Namespaces & Generics
    // =========================================================================
    {
      name: 'Classes, Structs & Inherited Classes',
      scope: [
        'entity.name.class',
        'entity.name.type.class',
        'entity.name.type.struct',
        'entity.other.inherited-class',
        'support.class',
      ],
      settings: {
        foreground: syntax.class,
      },
    },
    {
      name: 'Namespaces, Modules, Packages & Crates',
      scope: [
        'entity.name.namespace',
        'entity.name.module',
        'entity.name.package',
        'entity.name.type.module',
        'support.other.namespace',
        'entity.name.scope-resolution',
        'storage.modifier.package',
        'storage.modifier.import',
      ],
      settings: {
        foreground: syntax.namespace,
      },
    },
    {
      name: 'Types, Enums & Primitive Types',
      scope: [
        'entity.name.type',
        'entity.name.type.enum',
        'support.type',
        'support.type.sys-types',
        'support.type.primitive',
        'storage.type.primitive',
        'storage.type.built-in',
        'storage.type.c',
        'storage.type.cs',
        'storage.type.java',
        'storage.type.go',
        'storage.type.core.rust',
        'storage.class.std.rust',
        'storage.type.kotlin',
        'storage.type.swift',
        'storage.type.zig',
        'storage.type.solidity',
        'keyword.type.cs',
        'keyword.primitive-datatypes.swift',
      ],
      settings: {
        foreground: syntax.type,
      },
    },
    {
      name: 'Interfaces, Protocols & Traits',
      scope: [
        'entity.name.type.interface',
        'entity.name.type.trait',
        'entity.name.type.protocol',
        'entity.name.type.typeclass',
      ],
      settings: {
        foreground: syntax.interface,
        fontStyle: 'italic',
      },
    },
    {
      name: 'Generics & Type Parameters',
      scope: [
        'entity.name.type.type-parameter',
        'meta.type.parameters entity.name.type',
        'meta.indexer.mappedtype.declaration entity.name.type',
        'entity.name.type.template',
      ],
      settings: {
        foreground: syntax.parameter,
        fontStyle: 'italic',
      },
    },

    // =========================================================================
    // Web: HTML, JSX, TSX, Vue, Svelte, Astro, XML, SVG & CSS
    // =========================================================================
    {
      name: 'HTML / XML / SVG / Template Tags',
      scope: [
        'entity.name.tag',
        'entity.name.tag.html',
        'entity.name.tag.xml',
        'entity.name.tag.svg',
        'meta.tag.sgml',
      ],
      settings: {
        foreground: syntax.tag,
      },
    },
    {
      name: 'JSX / TSX / Vue / Svelte / Astro Component Tags',
      scope: [
        'support.class.component',
        'support.class.component.jsx',
        'support.class.component.tsx',
        'entity.name.tag.component',
        'entity.name.tag.svelte',
        'entity.name.tag.vue',
        'entity.name.tag.astro',
      ],
      settings: {
        foreground: syntax.componentTag,
      },
    },
    {
      name: 'Tag Punctuation',
      scope: [
        'punctuation.definition.tag',
        'punctuation.definition.tag.begin',
        'punctuation.definition.tag.end',
      ],
      settings: {
        foreground: syntax.punctuation,
      },
    },
    {
      name: 'HTML / JSX / XML Attributes',
      scope: [
        'entity.other.attribute-name',
        'entity.other.attribute-name.html',
        'entity.other.attribute-name.xml',
        'entity.other.attribute-name.jsx',
        'entity.other.attribute-name.tsx',
      ],
      settings: {
        foreground: syntax.attribute,
        fontStyle: 'italic',
      },
    },
    {
      name: 'CSS / SCSS / Sass / Less / Stylus / PostCSS Properties',
      scope: [
        'source.css support.type.property-name',
        'source.scss support.type.property-name',
        'source.sass support.type.property-name',
        'source.less support.type.property-name',
        'source.stylus support.type.property-name',
        'source.postcss support.type.property-name',
      ],
      settings: {
        foreground: syntax.property,
      },
    },
    {
      name: 'CSS Classes, IDs & Selectors',
      scope: [
        'entity.other.attribute-name.class',
        'entity.other.attribute-name.id',
        'entity.other.attribute-name.parent-selector',
      ],
      settings: {
        foreground: syntax.class,
      },
    },
    {
      name: 'CSS Pseudo-classes, Pseudo-elements & At-Rules',
      scope: [
        'entity.other.attribute-name.pseudo-class',
        'entity.other.attribute-name.pseudo-element',
        'keyword.control.at-rule',
        'support.constant.property-value.css',
      ],
      settings: {
        foreground: syntax.keyword,
        fontStyle: 'italic',
      },
    },

    // =========================================================================
    // Systems, Low-Level, Assembly, Shaders, Hardware & Smart Contracts
    // =========================================================================
    {
      name: 'Assembly (Opcodes, Mnemonics, Registers, Directives, Labels)',
      scope: [
        'keyword.mnemonic.assembly',
        'keyword.control.asm',
        'support.function.mnemonic.asm',
        'source.asm keyword.operator',
      ],
      settings: {
        foreground: syntax.keyword,
        fontStyle: 'bold',
      },
    },
    {
      name: 'Assembly Registers',
      scope: [
        'variable.register',
        'variable.language.register.asm',
        'support.variable.register.asm',
        'entity.name.register',
      ],
      settings: {
        foreground: syntax.parameter,
      },
    },
    {
      name: 'Assembly Labels & Directives',
      scope: [
        'entity.name.function.label.asm',
        'entity.name.label.asm',
        'keyword.control.directive.asm',
        'support.directive.asm',
      ],
      settings: {
        foreground: syntax.decorator,
      },
    },
    {
      name: 'Shaders (GLSL, HLSL, WGSL) Built-ins & Semantics',
      scope: [
        'support.variable.glsl',
        'support.variable.hlsl',
        'support.type.wgsl',
        'support.constant.semantic.hlsl',
        'keyword.other.interpolation.wgsl',
        'variable.language.wgsl',
      ],
      settings: {
        foreground: syntax.type,
      },
    },
    {
      name: 'Hardware Description (Verilog, SystemVerilog, VHDL)',
      scope: [
        'keyword.other.module.verilog',
        'keyword.other.endmodule.verilog',
        'keyword.other.systemverilog',
        'support.type.vhdl',
        'storage.type.vhdl',
      ],
      settings: {
        foreground: syntax.keyword,
      },
    },
    {
      name: 'Smart Contracts (Solidity, Move)',
      scope: [
        'keyword.control.solidity',
        'storage.modifier.visibility.solidity',
        'storage.modifier.stateMutability.solidity',
        'support.type.move',
      ],
      settings: {
        foreground: syntax.control,
      },
    },

    // =========================================================================
    // Enterprise, Dynamic & Functional Languages
    // =========================================================================
    {
      name: 'Python Decorators & Built-in Exceptions',
      scope: [
        'support.type.exception.python',
        'support.type.metaclass.python',
        'meta.attribute.python',
      ],
      settings: {
        foreground: syntax.class,
      },
    },
    {
      name: 'Ruby / PHP / Perl / Elixir Special Identifiers',
      scope: [
        'variable.other.readwrite.instance.ruby',
        'variable.other.readwrite.class.ruby',
        'variable.other.php',
        'punctuation.definition.variable.php',
        'variable.other.readwrite.global.perl',
        'entity.name.tag.script.php',
      ],
      settings: {
        foreground: syntax.property,
      },
    },
    {
      name: 'Functional Languages (Haskell, OCaml, Clojure, Lisp, Elm, Lean)',
      scope: [
        'entity.name.type.haskell',
        'storage.type.haskell',
        'storage.type.ocaml',
        'entity.name.function.clojure',
        'keyword.control.lean',
        'entity.name.type.elm',
      ],
      settings: {
        foreground: syntax.interface,
      },
    },
    {
      name: 'Dart / Flutter & Kotlin / Scala / Swift Special',
      scope: [
        'support.class.dart',
        'meta.declaration.annotation.dart',
        'storage.modifier.annotation.kotlin',
        'entity.name.class.scala',
      ],
      settings: {
        foreground: syntax.class,
      },
    },

    // =========================================================================
    // Data, Query, Config, Shell & Infrastructure as Code (IaC)
    // =========================================================================
    {
      name: 'SQL (DDL, DML, Joins, Aggregates, Types)',
      scope: [
        'source.sql keyword.other.DML',
        'source.sql keyword.other.DDL',
        'source.sql keyword.other.SQL',
        'source.sql keyword.other.alias',
        'source.sql keyword.other.order',
      ],
      settings: {
        foreground: syntax.keyword,
        fontStyle: 'bold',
      },
    },
    {
      name: 'SQL Tables, Databases & Functions',
      scope: [
        'source.sql constant.other.database-name',
        'source.sql constant.other.table-name',
        'source.sql support.function.aggregate',
        'source.sql support.function.scalar',
      ],
      settings: {
        foreground: syntax.function,
      },
    },
    {
      name: 'GraphQL, Prisma, KQL & PromQL',
      scope: [
        'meta.selectionset.graphql variable',
        'entity.name.fragment.graphql',
        'variable.fragment.graphql',
        'keyword.control.prisma',
        'entity.name.type.prisma',
        'keyword.operator.kql',
        'support.function.promql',
      ],
      settings: {
        foreground: syntax.property,
      },
    },
    {
      name: 'JSON Key — Level 0',
      scope: ['source.json meta.structure.dictionary.json support.type.property-name.json'],
      settings: { foreground: syntax.function },
    },
    {
      name: 'JSON Key — Level 1',
      scope: [
        'source.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json support.type.property-name.json',
      ],
      settings: { foreground: syntax.class },
    },
    {
      name: 'JSON Key — Level 2',
      scope: [
        'source.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json support.type.property-name.json',
      ],
      settings: { foreground: syntax.string },
    },
    {
      name: 'JSON Key — Level 3',
      scope: [
        'source.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json support.type.property-name.json',
      ],
      settings: { foreground: syntax.keyword },
    },
    {
      name: 'JSON Key — Level 4',
      scope: [
        'source.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json support.type.property-name.json',
      ],
      settings: { foreground: syntax.parameter },
    },
    {
      name: 'JSON Key — Level 5',
      scope: [
        'source.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json meta.structure.dictionary.value.json meta.structure.dictionary.json support.type.property-name.json',
      ],
      settings: { foreground: syntax.type },
    },
    {
      name: 'YAML Keys, Anchors & Aliases',
      scope: [
        'entity.name.tag.yaml',
        'punctuation.definition.block.sequence.item.yaml',
        'punctuation.separator.key-value.mapping.yaml',
      ],
      settings: {
        foreground: syntax.property,
      },
    },
    {
      name: 'YAML Anchors & Aliases',
      scope: ['variable.other.alias.yaml', 'entity.name.type.anchor.yaml'],
      settings: {
        foreground: syntax.decorator,
        fontStyle: 'italic underline',
      },
    },
    {
      name: 'TOML, INI & .env Configuration Keys',
      scope: [
        'variable.other.key.toml',
        'entity.name.section.toml',
        'keyword.other.definition.ini',
        'entity.name.section.group-title.ini',
        'variable.other.env',
      ],
      settings: {
        foreground: syntax.property,
      },
    },
    {
      name: 'Shell, Bash, Zsh, PowerShell & Batch',
      scope: [
        'source.shell variable.other',
        'source.powershell variable.other',
        'variable.other.readwrite.powershell',
        'variable.other.normal.shell',
        'variable.other.positional.shell',
        'variable.other.special.shell',
        'variable.other.readwrite.batchfile',
      ],
      settings: {
        foreground: syntax.constant,
      },
    },
    {
      name: 'Shell Builtins & Flags',
      scope: [
        'support.function.builtin.shell',
        'support.function.powershell',
        'keyword.other.command.batchfile',
      ],
      settings: {
        foreground: syntax.function,
      },
    },
    {
      name: 'Dockerfile, Terraform/HCL, Bicep, Nix, Makefile & CMake',
      scope: [
        'keyword.other.special-method.dockerfile',
        'entity.name.type.terraform',
        'variable.other.member.terraform',
        'keyword.control.bicep',
        'entity.other.attribute-name.multipart.nix',
        'entity.name.function.target.makefile',
        'meta.scope.prerequisites.makefile',
        'support.function.cmake',
      ],
      settings: {
        foreground: syntax.class,
      },
    },
    {
      name: 'Dates & Timestamps',
      scope: ['constant.other.date', 'constant.other.timestamp'],
      settings: {
        foreground: syntax.parameter,
      },
    },

    // =========================================================================
    // Markdown, reStructuredText & AsciiDoc
    // =========================================================================
    {
      name: 'Markdown — Headings (H1–H6)',
      scope: [
        'markup.heading',
        'markdown.heading',
        'markup.heading.markdown punctuation.definition.heading.markdown',
        'entity.name.section.markdown',
        'markup.heading.asciidoc',
      ],
      settings: {
        foreground: syntax.class,
        fontStyle: 'bold',
      },
    },
    {
      name: 'Markdown — Bold',
      scope: ['markup.bold', 'markup.bold string'],
      settings: {
        foreground: syntax.parameter,
        fontStyle: 'bold',
      },
    },
    {
      name: 'Markdown — Italic',
      scope: ['markup.italic', 'emphasis'],
      settings: {
        foreground: syntax.control,
        fontStyle: 'italic',
      },
    },
    {
      name: 'Markdown — Bold Italic',
      scope: ['markup.bold markup.italic', 'markup.italic markup.bold'],
      settings: {
        foreground: syntax.tag,
        fontStyle: 'bold italic',
      },
    },
    {
      name: 'Markdown — Strikethrough',
      scope: ['markup.strikethrough'],
      settings: {
        foreground: syntax.comment,
        fontStyle: 'strikethrough',
      },
    },
    {
      name: 'Markdown — Inline Code',
      scope: [
        'markup.inline.raw',
        'markup.inline.raw.string.markdown',
        'markup.raw.restructuredtext',
      ],
      settings: {
        foreground: syntax.string,
      },
    },
    {
      name: 'Markdown — Fenced Code Blocks & Language',
      scope: [
        'markup.raw.block',
        'markup.fenced_code.block.markdown',
        'markup.raw.block.fenced.markdown',
        'punctuation.definition.fenced.markdown',
        'fenced_code.block.language',
        'variable.language.fenced.markdown',
      ],
      settings: {
        foreground: syntax.prose,
      },
    },
    {
      name: 'Markdown — Links & References',
      scope: [
        'string.other.link.title.markdown',
        'string.other.link.description.title.markdown',
        'markup.underline.link',
        'markup.underline.link.image',
        'constant.other.reference.link.markdown',
      ],
      settings: {
        foreground: syntax.function,
      },
    },
    {
      name: 'Markdown — Lists, Blockquotes, Separators & Frontmatter',
      scope: [
        'beginning.punctuation.definition.list.markdown',
        'punctuation.definition.list_item.markdown',
        'markup.quote punctuation.definition.blockquote.markdown',
        'meta.separator.markdown',
        'punctuation.definition.frontmatter.markdown',
      ],
      settings: {
        foreground: syntax.type,
      },
    },
    {
      name: 'Markdown — Quote Text',
      scope: ['markup.quote'],
      settings: {
        foreground: syntax.docComment,
        fontStyle: 'italic',
      },
    },
    {
      name: 'Markdown — Table',
      scope: ['markup.table'],
      settings: {
        foreground: syntax.prose,
      },
    },

    // =========================================================================
    // Diff, Patch, Logs, URLs, Invalid & Deprecated
    // =========================================================================
    {
      name: 'Diff & VCS — Inserted',
      scope: ['markup.inserted', 'markup.inserted.git_gutter'],
      settings: { foreground: syntax.diffAdded },
    },
    {
      name: 'Diff & VCS — Deleted',
      scope: ['markup.deleted', 'markup.deleted.git_gutter'],
      settings: { foreground: syntax.diffDeleted },
    },
    {
      name: 'Diff & VCS — Changed',
      scope: ['markup.changed', 'markup.changed.git_gutter'],
      settings: { foreground: syntax.diffModified },
    },
    {
      name: 'Diff & VCS — Header',
      scope: ['meta.diff', 'meta.diff.header', 'meta.diff.range'],
      settings: { foreground: syntax.comment },
    },
    {
      name: 'Logs — Error',
      scope: ['log.error', 'log.fatal'],
      settings: { foreground: syntax.invalid, fontStyle: 'bold' },
    },
    {
      name: 'Logs — Warning',
      scope: ['log.warning'],
      settings: { foreground: syntax.class, fontStyle: 'bold' },
    },
    {
      name: 'Logs — Info & Debug',
      scope: ['log.info'],
      settings: { foreground: syntax.type },
    },
    {
      name: 'Logs — Debug / Trace',
      scope: ['log.debug', 'log.verbose'],
      settings: { foreground: syntax.comment },
    },
    {
      name: 'URLs & URIs',
      scope: ['*url*', '*link*', '*uri*'],
      settings: { fontStyle: 'underline' },
    },
    {
      name: 'Invalid & Illegal',
      scope: ['invalid', 'invalid.illegal', 'markup.error'],
      settings: {
        foreground: syntax.invalid,
        fontStyle: 'underline italic',
      },
    },
    {
      name: 'Deprecated',
      scope: ['invalid.deprecated'],
      settings: {
        foreground: syntax.comment,
        fontStyle: 'strikethrough italic',
      },
    },
  ];
}

/**
 * Compiles a palette into a complete, deterministic VS Code color theme object.
 * @param {import('./palettes.mjs').abyssalGalleon} palette
 */
export function buildTheme(palette) {
  return {
    $schema: 'vscode://schemas/color-theme',
    name: palette.meta.name,
    type: palette.meta.type,
    semanticHighlighting: true,
    colors: buildColors(palette),
    semanticTokenColors: buildSemanticTokenColors(palette),
    tokenColors: buildTokenColors(palette),
  };
}
