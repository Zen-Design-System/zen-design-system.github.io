const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/lib-9RiSORth.js","assets/lib-6kHDiNDa.js","assets/rolldown-runtime-hePW80VL.js","assets/vue-DoPawpbD.js","assets/snippet-DySf4AmO.js","assets/swift-D1PY51hN.js","assets/scale-BRPhnRFA.js"])))=>i.map(i=>d[i]);
import{n as e,r as t}from"./rolldown-runtime-hePW80VL.js";import{Ai as n,B as r,Bn as i,Br as a,Bt as o,Ca as s,Di as c,Do as l,E as u,En as d,Eo as f,Fi as p,G as m,Gr as h,Gt as g,H as _,Ha as v,Hi as ee,Ht as te,I as y,Jt as ne,K as re,Kn as b,L as x,La as S,Lr as C,M as w,Mi as T,Mn as E,N as D,Na as ie,Ni as O,Pa as k,Pn as ae,Pr as oe,Q as A,Qa as j,Qn as M,Qo as se,Ri as ce,Rr as le,Sa as N,Sn as ue,T as de,U as P,Ui as F,Ur as I,Ut as fe,V as pe,Va as L,Vt as me,Xn as R,Ya as z,Yi as he,Yn as ge,Z as B,Za as V,Zn as H,Zt as _e,_a as ve,bo as ye,co as be,ct as xe,dn as Se,do as Ce,ds as U,eo as W,es as we,fo as Te,fs as Ee,ft as G,ga as De,hn as K,ii as Oe,k as ke,m as Ae,mn as je,mo as Me,ni as Ne,p as Pe,pa as Fe,ps as Ie,ri as Le,rs as Re,rt as ze,sn as Be,so as Ve,t as He,tn as Ue,ut as We,x as Ge,xa as q,xi as Ke,xn as qe,y as Je,z as Ye,zi as Xe,zr as Ze}from"./ZenProvider-CLK1T3kW.js";import{l as Qe,s as $e}from"./trend-Ohh3DSr_.js";import{t as et}from"./preload-helper-B56ZZJhb.js";import{n as tt,t as nt}from"./workspace-logo-BbRigggK.js";var rt=Ee(),J=Ie(),Y=U(),it=(0,J.createContext)(`dashboard`),at=[{key:`density`,label:`Component Size`,values:[{id:`compact`,label:`Compact`},{id:`comfortable`,label:`Comfortable`}]},{key:`componentTheme`,label:`Component Theme`,values:[{id:`neutral-s1`,label:`Neutral-S1`},{id:`brand-s1`,label:`Brand-S1`},{id:`neutral-s2`,label:`Neutral-S2`},{id:`brand-s2`,label:`Brand-S2`},{id:`neutral-s3`,label:`Neutral-S3`},{id:`neutral-s4`,label:`Neutral-S4`},{id:`neutral-s5`,label:`Neutral-S5`},{id:`neutral-s6`,label:`Neutral-S6`},{id:`neutral-s7`,label:`Neutral-S7`}]},{key:`typography`,label:`Typography`,values:[{id:`dashboard`,label:`Dashboard`},{id:`popular`,label:`Popular`},{id:`mobile`,label:`Mobile`}]},{key:`radius`,label:`Corner Radius`,values:[{id:`rounded`,label:`Rounded`},{id:`smooth`,label:`Smooth`},{id:`standard`,label:`Standard`},{id:`luxury`,label:`Luxury`}]},{key:`emphasis`,label:`Emphasis Level`,values:[{id:`medium`,label:`Medium`},{id:`strong`,label:`Strong`},{id:`light`,label:`Light`}]},{key:`contrast`,label:`Contrast`,values:[{id:`standard`,label:`Standard`},{id:`high`,label:`High`}]}];function ot({open:e,onOpenChange:t,settings:n,onSettingsChange:r}){return(0,Y.jsx)(Ce,{type:`standard`,size:`small`,open:e,onOpenChange:t,title:`Appearance`,description:`How the components on this page render.`,children:(0,Y.jsx)(M,{gap:`md`,children:at.map(e=>(0,Y.jsx)(ee,{label:e.label,options:e.values.map(e=>({value:e.id,label:e.label})),value:n[e.key],onValueChange:t=>r({[e.key]:t})},e.key))})})}function st({theme:e,onChange:t}){let n=e===`dark`;return(0,Y.jsx)(l,{appearance:`flat`,level:`primary`,"aria-label":`Dark mode`,"aria-pressed":n,icon:n?`icon-moon-01-solid`:`icon-sun-solid`,onClick:()=>t(n?`light`:`dark`)})}function ct({title:e,description:t,children:n}){return(0,Y.jsxs)(`div`,{className:`platform-page-template`,children:[(0,Y.jsxs)(M,{as:`header`,gap:`sm`,className:`platform-page-header`,children:[(0,Y.jsx)(V,{level:1,textStyle:`Display/3`,children:e}),t?(0,Y.jsx)(j,{textStyle:`Body/Extra/Regular`,tone:`base`,children:t}):null]}),(0,Y.jsx)(`div`,{className:`platform-page-template__body`,children:n})]})}var lt=(0,J.createContext)(null),ut=()=>(0,J.useContext)(lt),dt=null,ft=new Set,pt=e=>(ft.add(e),()=>{ft.delete(e)});function mt(e){e!==dt&&(dt=e,ft.forEach(e=>e()))}function ht(e){return(0,J.useSyncExternalStore)(pt,()=>dt===e,()=>!1)}var gt=(0,J.createContext)(null),_t=()=>(0,J.useContext)(gt),vt={$comment:`Written by tools/code-languages/vue-parity.mjs --write: the Vue components whose API and DOM match React (the Code view's status manifest reads ready/markup), what @zen-ds/vue exports, and each ready component's props, emits and slots (the Vue emitter reads them); entries: the same for the package's other entries (@zen-ds/vue/ai-ui).`,ready:`Accordion.ActionBar.AiChatBlock.AiChatBubble.AiChatField.AiChatThread.AiVoiceConversation.AlertBanner.AppShell.AppShellAccount.AppShellAction.AppShellHeader.AppShellPane.AreaChart.AutocompleteField.Avatar.AvatarStack.AvatarStatus.Badge.BadgeCounter.BadgeStatus.BarChart.BarList.BottomNavigation.BottomSheet.Box.BreadcrumbItem.Breadcrumbs.BulletChart.Button.CalendarAgenda.CalendarAgendaItem.CalendarDate.CalendarDayCell.CalendarDayTile.CalendarEvent.CalendarEventBlock.CalendarMonth.CalendarNowLine.CalendarTimeGrid.CalendarToolbar.CalendarWeekStrip.Card.ChartCard.ChatAvatarGroup.ChatBubble.ChatCall.ChatComposer.ChatComposerReply.ChatConversationItem.ChatDateDivider.ChatEmojiPicker.ChatFile.ChatMessage.ChatPhotos.ChatReactionPicker.ChatReactions.ChatReactorsPanel.ChatReadList.ChatReplyQuote.ChatThread.ChatVoice.Checkbox.CheckboxMarkIndicator.Chip.ChipGroup.ColorField.ColorPicker.ColorSelector.ColorSwatch.ComboChart.Container.ControlBarSelectItem.CurvePreview.DashboardHeader.DateField.DatePicker.DatePickerAction.DatePickerHeader.DatePickerItem.DatePickerMonthYear.DatePickerSheet.DatePickerTimePicker.DescriptionItem.DescriptionList.Dialog.Divider.DockIcon.DonutChart.EmptyState.EmptyStateIllustration.FileIcon.FileUpload.Flag.Form.FormActions.FormField.FormFieldset.FunnelChart.GaugeChart.Grid.GroupedBarChart.Heading.HeadingField.HeatmapChart.Icon.IconButton.Image.InlineMessage.InputConditionItem.InputConditions.InputContent.InputField.InputHelpText.InputLabel.InputLeadingTrailing.Kanban.KanbanCard.KanbanColumn.LineChart.Link.List.ListBox.ListItem.Menu.MenuGroup.MenuItem.MenuSeparator.Metric.MetricCard.MetricTrend.ModalActions.ModalForm.NpsScale.NumberField.OpinionScale.PageHeader.Pagination.PaginationItem.Popover.PopoverBunkAction.PopoverBunkActionDivider.PopoverBunkActionGroup.PopoverItem.PopoverManualAddNew.PopoverSearch.ProgressBar.ProgressCircle.PropertyDate.PropertyField.PropertyPeople.PropertySelect.PropertyStatus.PropertyTags.PropertyText.RadialChart.RadioButton.Rating.RatingDisplay.RichTextEditorBar.RichTextField.ScheduleDayPlanner.ScheduleEventCard.ScheduleHourLabel.ScheduleItinerary.ScheduleItineraryItem.ScheduleResource.ScheduleResourceGrid.ScheduleSlot.ScheduleSlotPicker.Search.Segmented.SegmentedItem.SelectField.Shape.SheetCode.SheetKey.SheetKeys.SheetTable.SidePanel.Sidebar.SidebarMenuItem.SidebarMenuSection.SidebarSubHeader.SidebarSubMenu.SkeletonHeading.SkeletonShape.SkeletonText.Slider.SliderField.Stack.StackBarChart.Stepper.StepperItem.TabItem.TabPanel.Table.TableActions.TableBadges.TableMedia.TableTags.TableText.TableTrend.Tabs.Tag.Text.TextAreaField.TextRun.Thumbnail.TimelineActivity.TimelineGantt.TimelineGanttBar.TimelineGanttLabel.TimelineItem.TimelineMarker.TimelineMilestone.TimelineMilestones.Toast.ToastProvider.ToastStack.Toggle.ToggleButton.ToggleListItem.Tooltip.TooltipSurface.TopNavigation.TopNavigationActionButton.UploaderFileItem.VisuallyHidden.VoiceRecorder.ZenPortalProvider.ZenProvider`.split(`.`),markup:[],exports:`Accordion.ActionBar.AiChatBlock.AiChatBubble.AiChatField.AiChatThread.AiVoiceConversation.AlertBanner.AppShell.AppShellAccount.AppShellAction.AppShellHeader.AppShellPane.AreaChart.AutocompleteField.Avatar.AvatarStack.AvatarStatus.Badge.BadgeCounter.BadgeStatus.BarChart.BarList.BottomNavigation.BottomNavigationItem.BottomSheet.Box.BreadcrumbItem.Breadcrumbs.BulletChart.Button.CalendarAgenda.CalendarAgendaItem.CalendarDate.CalendarDayCell.CalendarDayTile.CalendarEvent.CalendarEventBlock.CalendarMonth.CalendarNowLine.CalendarTimeGrid.CalendarToolbar.CalendarWeekStrip.Card.ChartCard.ChatAvatarGroup.ChatBubble.ChatCall.ChatComposer.ChatComposerReply.ChatConversationItem.ChatDateDivider.ChatEmojiPicker.ChatFile.ChatMessage.ChatPhotos.ChatReactionPicker.ChatReactions.ChatReactorsPanel.ChatReadList.ChatReplyQuote.ChatThread.ChatVoice.Checkbox.CheckboxMarkIndicator.Chip.ChipGroup.ColorField.ColorPicker.ColorSelector.ColorSwatch.ComboChart.Container.ControlBarSelectItem.CurvePreview.DEFAULT_LINE_STROKE.DEFAULT_SHAPE_FILL.DashboardHeader.DateField.DatePicker.DatePickerAction.DatePickerHeader.DatePickerItem.DatePickerMonthYear.DatePickerSheet.DatePickerTimePicker.DescriptionItem.DescriptionList.Dialog.Divider.DockIcon.DonutChart.EmptyState.EmptyStateIllustration.FULL_ARC.FileIcon.FileUpload.Flag.Form.FormActions.FormField.FormFieldset.FunnelChart.GaugeChart.Grid.GroupedBarChart.Heading.HeadingField.HeatmapChart.Icon.IconButton.Image.InlineMessage.InputConditionItem.InputConditions.InputContent.InputField.InputHelpText.InputLabel.InputLeadingTrailing.Kanban.KanbanCard.KanbanColumn.LineChart.Link.List.ListBox.ListItem.Menu.MenuGroup.MenuItem.MenuSeparator.Metric.MetricCard.MetricTrend.ModalActions.ModalForm.NpsScale.NumberField.OpinionScale.PageHeader.Pagination.PaginationItem.Popover.PopoverBulkAction.PopoverBulkActionDivider.PopoverBulkActionGroup.PopoverBunkAction.PopoverBunkActionDivider.PopoverBunkActionGroup.PopoverItem.PopoverManualAddNew.PopoverSearch.ProgressBar.ProgressCircle.PropertyDate.PropertyField.PropertyPeople.PropertySelect.PropertyStatus.PropertyTags.PropertyText.RadialChart.RadioButton.Rating.RatingDisplay.RichTextEditorBar.RichTextField.SHAPE_DEFAULT_SIZE.STAR_RATIO.ScheduleDayPlanner.ScheduleEventCard.ScheduleHourLabel.ScheduleItinerary.ScheduleItineraryItem.ScheduleResource.ScheduleResourceGrid.ScheduleSlot.ScheduleSlotPicker.Search.Segmented.SegmentedItem.SelectField.Shape.SheetCode.SheetKey.SheetKeys.SheetTable.SidePanel.Sidebar.SidebarMenuItem.SidebarMenuSection.SidebarSubHeader.SidebarSubMenu.SkeletonHeading.SkeletonShape.SkeletonText.Slider.SliderField.Stack.StackBarChart.Stepper.StepperItem.StepperStep.TOOLTIP_HOVER_DELAY.TabItem.TabPanel.Table.TableActions.TableBadges.TableMedia.TableTags.TableText.TableTrend.Tabs.Tag.Text.TextAreaField.TextRun.Thumbnail.TimelineActivity.TimelineGantt.TimelineGanttBar.TimelineGanttLabel.TimelineItem.TimelineMarker.TimelineMilestone.TimelineMilestones.Toast.ToastProvider.ToastStack.Toggle.ToggleButton.ToggleListItem.Tooltip.TooltipSurface.TopNavigation.TopNavigationActionButton.UploaderFileItem.VisuallyHidden.VoiceRecorder.ZenPortal.ZenPortalProvider.ZenProvider.accordionContentWidths.accordionSizes.accordionThemes.actionBarDirections.actionBarPositions.actionBarSurfaces.alertBannerSizes.alertBannerThemes.appShellBands.appShellCollapses.appShellHeaderDensities.appShellHeaderThemes.appShellMobileTops.appShellPaneSurfaces.appShellPaneThemes.appShellPatterns.arcData.arcFromData.avatarSizes.avatarStatusSizes.avatarStatuses.avatarThemes.badgeSizes.badgeStatusProgress.badgeStatusSizes.badgeStatuses.badgeThemes.boxEffectStyles.boxSurfaces.buttonAppearances.buttonFlatLevels.buttonIconFlatLevels.buttonIconMainLevels.buttonLevels.buttonMainLevels.buttonOverlayLevels.buttonSizes.buttonStates.calendarColors.calendarTitle.calendarViews.cardColors.cardSolidColors.cardSpacings.cardSurfaces.cardThemes.chartPalette.chartRingSizes.chatEmojiSet.chatHoldActions.chatHoldActionsFor.chatReactionEmojis.chatReactionGlyph.chatReactionOrder.chatReplySummary.chatVoiceSpeeds.checkboxStates.chipLevels.chipSizes.chipStates.chipThemes.chipVariants.clampAnchoredLeft.colorFormats.colorSwatchSizes.containerWidths.countInvalidFields.coverCrop.curvePreviewTypes.dashboardHeaderTypes.descriptionListLayouts.dialogThemes.dividerColors.dockIconSizes.dockIconSupportColors.dockIconThemes.ellipseAngle.ellipsePath.ellipsePoint.ellipseScale.emptyStateSizes.fileIconData.fileIconFormatOf.fileIconFormats.fitVectorPath.flagNames.flagSizes.focusFirstInvalidField.formActionsAlignments.formFieldsetKinds.forwardField.frameBorderSides.frameBorderStyles.frameBorders.frameFlips.gradientTypes.headingInputSizes.headingLevels.iconNames.iconSizes.imageFillModes.imageFits.imageRatios.inlineMessageThemes.inputLayouts.inputSizes.inputStates.invalidFields.isFullArc.jumpToChatMessage.kanbanCardStates.kanbanMove.kanbanPriorities.kanbanStatuses.layoutAlignSelfValues.layoutConstraintsX.layoutConstraintsY.layoutElements.layoutPositions.layoutScrolls.lineFromEnds.linkTones.linkUnderlines.listBoxColors.listBoxSurfaces.listBoxThemes.metricCardTypes.metricSizes.modalActionDirections.modalFormLayouts.normalizeArc.opinionEmotions.paginationItemSizes.paginationRange.paginationThemes.parseVectorPath.parseViewBox.plural.polygonPoints.preloadIcons.progressBarLayouts.progressBarThemes.progressCircleThemes.progressStatus.radioStates.ratingSizes.ratingThemes.registerIcons.resolveAnchoredAlign.resolveAnchoredSide.resolveZenLabels.richTextBlockTypes.searchShapes.searchSizes.searchStates.searchThemes.searchVariants.segmentedLevels.segmentedSizes.segmentedStates.shapeBooleanOperations.shapeCssVarOf.shapeFillTokens.shapeFills.shapeStrokeAligns.shapeStrokeTokens.shapeStrokes.shapeSupportHues.shapeTypes.sheetTableContents.shiftPeriod.sidebarRailBackgrounds.sidebarThemes.skeletonHeadingSizes.skeletonShapeSizes.skeletonShapes.skeletonTextLines.sliderFieldSizes.sliderFieldThemes.sliderSizes.sliderThemes.starPoints.stepperStates.tabSizes.tabStates.tabVariants.tableEditorTypeFor.tagStates.textElements.textTones.thumbnailShapes.toDate.toastTypes.toggleSizes.toggleStates.toggleThemes.tooltipColors.tooltipPlacements.tooltipSizes.topNavigationTypes.useAnchoredPosition.useAppShell.useCalendarDevice.useExclusivePopover.useFormState.useGridCell.useIconTooltip.usePortalContainer.usePresence.useToast.useVoiceLevels.useZen.useZenLabels.useZenLocale.vectorBounds.vectorPathData.visuallyHiddenElements.weekdayInitials.zenBlendModes.zenBrands.zenBreakpoints.zenComponentThemes.zenContrasts.zenDensities.zenEmphases.zenLabels.zenRadii.zenThemes.zenTypographies`.split(`.`),types:`AccordionContentWidth.AccordionSize.AccordionTheme.ActionBarAction.ActionBarDirection.ActionBarPosition.ActionBarSurface.ActionCall.ActionMarker.AiChatAction.AiChatFieldStyle.AiChatSuggestion.AiUiProps.AiVoiceState.AlertBannerSize.AlertBannerTheme.AnchoredAlign.AnchoredPlacement.AnchoredPositionOptions.AnchoredSide.AnchoredStyle.AppShellActionTone.AppShellBand.AppShellChrome.AppShellCollapse.AppShellContextValue.AppShellHeaderDensity.AppShellHeaderTheme.AppShellLayout.AppShellMobileTop.AppShellPaneSurface.AppShellPaneTheme.AppShellPattern.AutocompleteOption.AvatarBackground.AvatarShape.AvatarSize.AvatarStatusSize.AvatarStatusValue.AvatarTheme.BadgeBackground.BadgeSize.BadgeStatusSize.BadgeStatusValue.BadgeTheme.Binding.BottomNavigationAction.BottomNavigationActionTheme.BottomNavigationItem.BottomNavigationSelection.BottomNavigationTheme.BottomNavigationType.BottomSheetItem.BottomSheetSize.BottomSheetType.BoxEffectStyle.BoxSurface.BreadcrumbEmphasis.BreadcrumbItemData.BreadcrumbLevel.ButtonAppearance.ButtonLevel.ButtonSize.ButtonState.CalendarColor.CalendarDateInput.CalendarDevice.CalendarEventData.CalendarTimeGridView.CalendarView.CardColor.CardContent.CardSpacing.CardSubAction.CardSurface.CardTheme.Catalog.CatalogComponent.CatalogGuideline.ChartBullet.ChartComboDatum.ChartCompare.ChartDatum.ChartFill.ChartFormat.ChartFormatPreset.ChartLegendEntry.ChartLegendPosition.ChartPaletteName.ChartPoint.ChartRingSize.ChartSeries.ChartSlice.ChartStack.ChatCallState.ChatDomain.ChatFileKind.ChatHoldAction.ChatMessageContext.ChatPerson.ChatQuickReaction.ChatReaction.ChatReactionKind.ChatReplyKind.ChatReplyLabels.ChatReplyTarget.ChatSide.CheckboxSide.CheckboxState.ChipGroupOption.ChipLevel.ChipSelectionMode.ChipSize.ChipState.ChipTheme.ChipVariant.Classification.ColorFormat.ColorOption.ColorSwatchSize.ContainerWidth.ControlBarSelectItemState.ControlBarSelectItemTheme.CurvePreviewType.DashboardHeaderType.DatePickerDevice.DatePickerEvent.DatePickerItemState.DatePickerRange.DatePickerTime.DescriptionListItem.DescriptionListLayout.DialogAction.DialogTheme.DividerColor.DividerOrientation.DockIconBackground.DockIconSize.DockIconTheme.ElementSource.EmptyStateAction.EmptyStateSize.FieldShellOptions.FieldSlots.FileIconFormat.FlagName.FlagSize.FormActionsAlign.FormAutocompleteBinding.FormCheckboxBinding.FormDateFieldBinding.FormErrors.FormFieldName.FormFieldsOfType.FormFieldsetKind.FormNumberFieldBinding.FormRadioBinding.FormRichTextBinding.FormSelectFieldBinding.FormState.FormSubmitEvent.FormSubmitHelpers.FormSubmitResult.FormSubmitSource.FormTextFieldBinding.FormToggleBinding.FormTouched.FormValues.FrameBorder.FrameBorderSide.FrameBorderStyle.FrameFill.FrameFlip.FrameModes.GradientFillProps.GradientStop.GradientType.GridColumns.GridTracks.HeadingInputSize.HeadingLevel.IconColorMode.IconDefinition.IconName.IconSize.ImageCrop.ImageFillMode.ImageFillProps.ImageFit.ImageRatio.ImageRatioName.ImageStatus.InlineMessageTheme.InputConditionState.InputContentState.InputHelpTheme.InputLayout.InputLeadingTrailingOption.InputSize.InputState.IntentRule.KanbanAssignee.KanbanCardState.KanbanColumnDef.KanbanItem.KanbanMove.KanbanPosition.KanbanPriority.KanbanProps.KanbanRenderContext.KanbanStatus.LayoutAlignSelf.LayoutCellOutput.LayoutCellProps.LayoutConstraintX.LayoutConstraintY.LayoutElement.LayoutPosition.LayoutScroll.LayoutSizing.LayoutSpan.LinkTone.LinkUnderline.ListBoxColor.ListBoxSurface.ListBoxTheme.ListInset.LiveComposer.LiveComposerOptions.LivePhase.LiveState.MapMarker.MarkdownOptions.Marker.MarkerKind.MenuEntry.MenuGroupData.MenuItemData.MenuSeparatorData.MetricCardType.MetricCategory.MetricComparisonItem.MetricGoal.MetricSize.MetricTrendContent.MetricTrendDirection.MetricTrendValue.ModalActionDirection.ModalFormLayout.ModalIsolation.OpinionEmotion.OverlayHost.PageHeaderBack.PaginationItemSize.PaginationLevel.PaginationTheme.PathCommand.PendingMarker.PopoverItemControl.PopoverItemData.PopoverItemFunction.PopoverItemRole.PopoverItemTheme.PopoverWidth.PresencePhase.PrimaryAction.PrintOptions.Printed.Problem.ProgressBarLayout.ProgressBarTheme.ProgressCircleTheme.ProgressStatusScale.PropSchema.PropertyAddRequest.PropertyDateValue.PropertyFieldOption.PropertyFieldRow.PropertyIconTone.PropertyValueState.RadioSide.RadioState.RatingSize.RatingTheme.RefMarker.RichTextBlockType.RichTextCommand.ScheduleBookingData.ScheduleCardData.ScheduleColor.ScheduleResourceData.ScheduleSlotData.ScheduleStopData.SearchShape.SearchSize.SearchState.SearchTheme.SearchVariant.SegmentedLevel.SegmentedOption.SegmentedSize.SegmentedState.SelectFieldOption.ShapeArc.ShapeBooleanOperation.ShapeFill.ShapeStroke.ShapeStrokeAlign.ShapeType.SheetTableColumn.SheetTableContent.SidePanelSize.SidePanelType.SidebarBackground.SidebarItem.SidebarItemState.SidebarItemTheme.SidebarRailBackground.SidebarRegistration.SidebarSection.SidebarShellState.SidebarTheme.SidebarVariant.SkeletonHeadingSize.SkeletonShapeKind.SkeletonShapeSize.SliderFieldSize.SliderFieldTheme.SliderSize.SliderTheme.Slots.SpecOp.StateChange.StateMarker.StepperOrientation.StepperState.StepperStepData.TabOption.TabSize.TabState.TabVariant.TableAlign.TableBulkAction.TableCellContent.TableCellEditor.TableCellEditorType.TableColumn.TableEditEnd.TableRowAction.TableSort.TableSortDirection.TableTrendDirection.TagState.TagTheme.TextAlign.TextAreaSize.TextElement.TextTone.TextVerticalAlign.ThumbnailShape.ThumbnailSize.TimelineEntryData.TimelineGroupData.TimelineMarkerData.TimelineMilestoneData.TimelineTaskData.TimelineTone.ToastApi.ToastItem.ToastOptions.ToastPlacement.ToastType.ToggleSize.ToggleState.ToggleTheme.TooltipColor.TooltipPlacement.TooltipSize.TopNavigationAction.TopNavigationHeading.TopNavigationMargin.TopNavigationType.UiChild.UiEvent.UiNode.UiSpec.UiValue.UploaderFile.UploaderFileState.UseFormStateOptions.ValidateOptions.ValidationResult.ViewBox.VisuallyHiddenElement.VoiceLevelsOptions.VoiceRecorderState.WalkContext.ZenBlendMode.ZenBrand.ZenBreakpoint.ZenComponentTheme.ZenContextValue.ZenContrast.ZenDensity.ZenEmphasis.ZenGradient.ZenLabelOverrides.ZenLabels.ZenRadius.ZenTheme.ZenTypography`.split(`.`),entries:{"ai-ui":{exports:`AiUi.MARKERS.OpError.PENDING_KINDS.SPEC_VERSION.applyOps.assignIds.createLiveComposer.extractSlots.findNode.inline.isInteractive.isNode.keywordClassifier.markdownToNode.markdownToSpec.markerOf.nearest.nodeIds.primaryActionOf.readPath.renderNode.renderSpec.resolveArgs.splitPath.toJsx.validateSpec.walkNodes.writePath`.split(`.`),types:`ActionCall.ActionMarker.AiUiProps.Binding.Catalog.CatalogComponent.CatalogGuideline.Classification.IntentRule.LiveComposer.LiveComposerOptions.LivePhase.LiveState.MapMarker.MarkdownOptions.Marker.MarkerKind.PendingMarker.PrimaryAction.PrintOptions.Printed.Problem.PropSchema.RefMarker.Slots.SpecOp.StateChange.StateMarker.UiChild.UiEvent.UiNode.UiSpec.UiValue.ValidateOptions.ValidationResult.WalkContext`.split(`.`),components:{AiUi:{props:[`spec`,`catalog`,`data`,`state`,`defaultState`,`registry`,`idAttribute`],emits:[`stateChange`,`update:state`,`action`,`event`],slots:[],react:[`spec`,`catalog`,`data`,`state`,`defaultState`,`onStateChange`,`onAction`,`onEvent`,`registry`,`idAttribute`]}}}},components:JSON.parse(`{"Accordion":{"props":["title","headingLevel","size","theme","contentWidth","expanded","defaultExpanded"],"emits":["expandedChange","update:expanded"],"slots":["title"],"react":["ref","title","headingLevel","children","size","theme","contentWidth","expanded","defaultExpanded","onExpandedChange","className"]},"ActionBar":{"props":["position","direction","surface","primaryAction","secondaryAction","summary"],"emits":[],"slots":["summary"],"react":["position","direction","surface","primaryAction","secondaryAction","summary","children","overrides","ref"]},"AiChatBlock":{"props":["greeting","headingLevel","logo","suggestions"],"emits":[],"slots":["greeting","logo"],"react":["greeting","headingLevel","logo","suggestions","children","className","overrides","ref"]},"AiChatBubble":{"props":["side","actions","version","streaming","thinking","thinkingLabel"],"emits":[],"slots":["version"],"react":["side","children","actions","version","streaming","thinking","thinkingLabel","className","overrides","ref"]},"AiChatField":{"props":["placeholder","fieldStyle","model","onAttach","onVoice","onVoiceMode","listening","busy","disabled","value","defaultValue","onAccept","onClear"],"emits":["submit","modelClick","stopListening","stop","valueChange","update:value"],"slots":["model"],"react":["onSubmit","placeholder","fieldStyle","model","onModelClick","onAttach","onVoice","onVoiceMode","listening","onStopListening","busy","onStop","disabled","value","defaultValue","onValueChange","onAccept","onClear","className","overrides","ref"]},"AiChatThread":{"props":[],"emits":[],"slots":[],"react":["children","aria-label","className","ref"]},"AiVoiceConversation":{"props":["state","name","heading","headingLevel","guidance","speaker","transcript","levels","muted","note"],"emits":["mutedChange","update:muted","start","done","interrupt","end"],"slots":["guidance","heading","name","note","speaker","transcript"],"react":["state","name","heading","headingLevel","guidance","speaker","transcript","levels","muted","onMutedChange","onStart","onDone","onInterrupt","onEnd","note","className","ref","overrides"]},"AlertBanner":{"props":["theme","size","leading","action","onClose","closeLabel"],"emits":[],"slots":["action","leading"],"react":["children","theme","status","size","leading","action","onClose","closeLabel","className","ref","overrides"]},"AppShell":{"props":["pattern","collapse","canvas","mobileTop","band","sidebarCollapsed","defaultSidebarCollapsed","navOpen","defaultNavOpen","navLabel","mainId","layout","bodyGap","bodyPaddingX","bodyPaddingY"],"emits":["sidebarCollapsedChange","update:sidebarCollapsed","navOpenChange","update:navOpen"],"slots":["actionBar","backdrop","banner","bottomNavigation","floatingActions","header","hero","leadingPane","progress","sidePanel","sidebar","topNavigation","trailingPane"],"react":["pattern","collapse","sidebar","header","leadingPane","trailingPane","sidePanel","progress","floatingActions","banner","canvas","mobileTop","band","topNavigation","hero","backdrop","bottomNavigation","actionBar","sidebarCollapsed","defaultSidebarCollapsed","onSidebarCollapsedChange","navOpen","defaultNavOpen","onNavOpenChange","navLabel","mainId","layout","children","bodyGap","bodyPaddingX","bodyPaddingY","overrides","ref"]},"AppShellAccount":{"props":["name","src","theme","type"],"emits":[],"slots":[],"react":["name","src","theme","overrides","ref","type"]},"AppShellAction":{"props":["icon","count","dot","tone","appearance","tooltip"],"emits":[],"slots":["icon","tooltip"],"react":["icon","aria-label","count","dot","tone","appearance","tooltip","overrides","ref"]},"AppShellHeader":{"props":["theme","density"],"emits":[],"slots":["actions","center","leading","main","sections"],"react":["leading","center","actions","main","sections","theme","density","overrides","ref"]},"AppShellPane":{"props":["title","headingLevel","theme","surface"],"emits":[],"slots":["action","title"],"react":["title","headingLevel","action","theme","surface","children","overrides","ref"]},"AreaChart":{"props":["data","series","type","format","currency","height","initialIndex","showLegend","legendPosition","animate","palette"],"emits":[],"slots":[],"react":["data","series","type","format","currency","height","aria-label","className","ref","initialIndex","showLegend","legendPosition","animate","palette"]},"AutocompleteField":{"props":["id","label","helpText","helpTheme","helpIcon","error","options","value","defaultValue","invalidValues","readOnly","disabled","addLabel","popoverLabel","searchPlaceholder","onCreate","createLabel"],"emits":["valueChange","update:value"],"slots":["addLabel","createLabel","error","helpText","label","popoverLabel"],"react":["id","label","helpText","helpTheme","helpIcon","error","errorMessage","options","value","defaultValue","onValueChange","onChange","invalidValues","readOnly","disabled","addLabel","popoverLabel","searchPlaceholder","onCreate","createLabel","className","overrides","ref"]},"Avatar":{"props":["size","theme","background","shape","status","focus","src","alt"],"emits":[],"slots":[],"react":["size","theme","background","shape","status","focus","src","alt","children","className","ref"]},"AvatarStack":{"props":["items","max","showMore","size","theme","background","shape","status","focus"],"emits":[],"slots":[],"react":["items","max","showMore","overrides","size"]},"AvatarStatus":{"props":["status","size","label","decorative"],"emits":[],"slots":[],"react":["status","size","label","decorative","className","ref"]},"Badge":{"props":["size","theme","background","leading","leadingIcon","remove","removeLabel"],"emits":["remove"],"slots":["leading"],"react":["ref","children","size","theme","color","background","leading","leadingIcon","remove","onRemove","removeLabel","className","overrides"]},"BadgeCounter":{"props":["value","size","theme","background","leadingIcon"],"emits":[],"slots":["value"],"react":["value","size"]},"BadgeStatus":{"props":["status","size","progress"],"emits":[],"slots":[],"react":["ref","status","size","progress","children","className"]},"BarChart":{"props":["data","orientation","format","currency","height","initialIndex","color","activeColor","palette","animate","showAverage"],"emits":[],"slots":[],"react":["data","orientation","format","currency","height","aria-label","className","ref","initialIndex","color","activeColor","palette","animate","showAverage"]},"BarList":{"props":["data","headers","format","currency","initialIndex","animate"],"emits":[],"slots":["headers"],"react":["data","headers","format","currency","aria-label","className","ref","initialIndex","animate"]},"BottomNavigation":{"props":["items","value","type","theme","selection","showLabels","action","fixed","backdrop"],"emits":["valueChange","update:value"],"slots":[],"react":["items","children","value","onValueChange","type","theme","selection","showLabels","action","fixed","backdrop","aria-label","className","overrides","ref"]},"BottomNavigationItem":{"props":[],"emits":[],"slots":[],"react":[]},"BottomSheet":{"props":["open","title","type","size","items","selectedId","keepOpen","primaryAction","secondaryAction","actionsDirection","onSubmit","dismissible","inline","closeLabel"],"emits":["openChange","update:open","close","select"],"slots":["footer","header","primaryAction","search","secondaryAction","title"],"react":["open","isOpen","onOpenChange","onClose","title","header","type","size","search","items","selectedId","onSelect","keepOpen","children","primaryAction","secondaryAction","actionsDirection","footer","onSubmit","dismissible","inline","closeLabel","className","overrides","ref"]},"Box":{"props":["width","height","minWidth","maxWidth","minHeight","maxHeight","alignSelf","span","rowSpan","position","constraintX","constraintY","insetTop","insetRight","insetBottom","insetLeft","sticky","surface","border","borderWeight","borderSides","borderStyle","radius","radiusTopLeft","radiusTopRight","radiusBottomRight","radiusBottomLeft","cornerSmoothing","image","imageFit","imageCrop","imageScale","gradient","opacity","blendMode","rotation","flip","effectStyle","modes","hideOn","as","padding","paddingX","paddingY","scroll","group","mask","clip"],"emits":[],"slots":[],"react":["width","minWidth","maxWidth","alignSelf","height","minHeight","maxHeight","span","rowSpan","position","constraintX","constraintY","insetTop","insetRight","insetBottom","insetLeft","sticky","effectStyle","clip","radiusTopLeft","radiusTopRight","radiusBottomRight","radiusBottomLeft","cornerSmoothing","image","imageFit","imageCrop","imageScale","gradient","surface","border","borderWeight","borderSides","borderStyle","radius","opacity","blendMode","rotation","flip","modes","hideOn","padding","paddingX","paddingY","scroll","group","mask","as","children","ref"]},"BreadcrumbItem":{"props":["item","level","emphasis","current","state"],"emits":["navigate"],"slots":["item"],"react":["item","level","emphasis","current","state","onNavigate"]},"Breadcrumbs":{"props":["items","emphasis","master","maxItems"],"emits":["navigate"],"slots":[],"react":["items","children","emphasis","master","maxItems","onNavigate","aria-label","className","overrides","ref"]},"BulletChart":{"props":["data","actualLabel","targetLabel","showLegend","legendPosition","format","currency","initialIndex","animate","palette"],"emits":[],"slots":[],"react":["data","actualLabel","targetLabel","showLegend","legendPosition","format","currency","aria-label","className","ref","initialIndex","animate","palette"]},"Button":{"props":["level","startIcon","endIcon","size","appearance","state","type"],"emits":[],"slots":["endIcon","startIcon"],"react":["level","variant","size","appearance","state","startIcon","endIcon","leftIcon","rightIcon","children","overrides","ref","type"]},"CalendarAgenda":{"props":["events","from","days","onEventClick","device","today","empty"],"emits":[],"slots":["empty"],"react":["events","from","days","onEventClick","device","today","empty","overrides","ref"]},"CalendarAgendaItem":{"props":["start","end","title","meta","color","attendees","device","onClick"],"emits":[],"slots":["end","meta","start","title"],"react":["start","end","title","meta","color","attendees","device","onClick","overrides","ref"]},"CalendarDate":{"props":["day","size","state"],"emits":[],"slots":["day"],"react":["day","size","state","ref"]},"CalendarDayCell":{"props":["day","label","state","today","more","onMoreClick","onSelect","focusable","dateProps"],"emits":[],"slots":["day"],"react":["day","label","state","today","children","more","onMoreClick","onSelect","focusable","dateProps","overrides","ref"]},"CalendarDayTile":{"props":["weekday","day","selected","today","label"],"emits":[],"slots":["day","weekday"],"react":["weekday","day","selected","today","label","ref"]},"CalendarEvent":{"props":["title","time","kind","color","selected","onClick"],"emits":[],"slots":["time","title"],"react":["title","time","kind","color","selected","onClick","ref"]},"CalendarEventBlock":{"props":["title","time","showTime","titleLines","color","selected","onClick"],"emits":[],"slots":["time","title"],"react":["title","time","showTime","titleLines","color","selected","onClick","ref"]},"CalendarMonth":{"props":["month","value","defaultValue","events","onEventClick","selectedEventId","onMoreClick","device","today"],"emits":["valueChange","update:value"],"slots":[],"react":["month","value","defaultValue","onValueChange","events","onEventClick","selectedEventId","onMoreClick","device","today","aria-label","overrides","ref"]},"CalendarNowLine":{"props":["orientation"],"emits":[],"slots":[],"react":["orientation","ref"]},"CalendarTimeGrid":{"props":["view","date","events","startHour","endHour","now","today","onEventClick","selectedEventId","device"],"emits":["slotPress"],"slots":[],"react":["view","date","events","startHour","endHour","now","today","onEventClick","selectedEventId","onSlotPress","device","aria-label","overrides","ref"]},"CalendarToolbar":{"props":["title","date","today","titleLevel","view","views","onToday","onPrevious","onNext","device"],"emits":["viewChange","update:view"],"slots":["title"],"react":["title","date","today","titleLevel","view","views","onViewChange","onToday","onPrevious","onNext","device","overrides","ref"]},"CalendarWeekStrip":{"props":["week","value","defaultValue","events","variant","device","today"],"emits":["valueChange","update:value"],"slots":[],"react":["week","value","defaultValue","onValueChange","events","variant","device","today","aria-label","overrides","ref"]},"Card":{"props":["theme","color","spacing","selected","surface","onClick","subAction","as","width","minWidth","maxWidth","alignSelf","span","rowSpan"],"emits":[],"slots":["subAction"],"react":["width","minWidth","maxWidth","alignSelf","span","rowSpan","ref","children","theme","color","spacing","selected","active","surface","onClick","aria-label","subAction","as","className","overrides"]},"ChartCard":{"props":["span","rowSpan","title","headingLevel","icon","hint","metricLabel","value","onOpen","openLabel","ranges","range","rangesFullWidth","theme","color","surface","spacing"],"emits":["rangeChange","update:range"],"slots":["hint","icon","metricLabel","title","value"],"react":["span","rowSpan","title","headingLevel","icon","hint","metricLabel","description","value","onOpen","openLabel","ranges","range","onRangeChange","rangesFullWidth","theme","color","surface","spacing","children","className","ref","overrides"]},"ChatAvatarGroup":{"props":["people","size","online"],"emits":[],"slots":[],"react":["people","size","online","className","overrides","ref"]},"ChatBubble":{"props":["side","domain","time"],"emits":[],"slots":["time"],"react":["side","domain","time","children","ref"]},"ChatCall":{"props":["side","type","state","detail","actionLabel","onAction"],"emits":[],"slots":["detail"],"react":["side","type","state","detail","actionLabel","onAction","overrides","ref"]},"ChatComposer":{"props":["placeholder","label","actions","quickAction","device","disabled","replyTo","onCancelReply"],"emits":["send","emoji"],"slots":["actions","quickAction"],"react":["onSend","placeholder","label","onEmoji","actions","quickAction","device","disabled","replyTo","onCancelReply","className","overrides","ref"]},"ChatComposerReply":{"props":["target","onCancel"],"emits":[],"slots":[],"react":["target","onCancel","ref"]},"ChatConversationItem":{"props":["person","group","preview","call","callLabel","time","unread","online","selected","onClick"],"emits":[],"slots":["callLabel","preview","time"],"react":["person","group","preview","call","callLabel","time","unread","online","selected","onClick","overrides","ref"]},"ChatDateDivider":{"props":[],"emits":[],"slots":[],"react":["children","ref"]},"ChatEmojiPicker":{"props":["value","label"],"emits":["pick","back"],"slots":[],"react":["value","onPick","onBack","label","ref"]},"ChatFile":{"props":["side","kind","name","size","href"],"emits":["open"],"slots":["size"],"react":["side","kind","name","size","href","onOpen","overrides","ref"]},"ChatMessage":{"props":["side","domain","author","showName","continued","time","status","failed","onRetry","reactions","seenBy","id","replyTo","onJumpToReply","holdActions","reaction","onReact","onMoreReactions"],"emits":["holdAction"],"slots":["status","time"],"react":["side","domain","author","showName","continued","time","status","failed","onRetry","reactions","seenBy","children","id","replyTo","onJumpToReply","holdActions","onHoldAction","reaction","onReact","onMoreReactions","className","overrides","ref"]},"ChatPhotos":{"props":["side","photos"],"emits":["open"],"slots":[],"react":["side","photos","onOpen","ref"]},"ChatReactionPicker":{"props":["value","label","onMore"],"emits":["valueChange","update:value"],"slots":[],"react":["value","onValueChange","label","onMore","ref"]},"ChatReactions":{"props":["reactions","mine","onRemoveMine","side","device"],"emits":[],"slots":[],"react":["reactions","mine","onRemoveMine","side","device","ref"]},"ChatReactorsPanel":{"props":["reactions","mine","onRemoveMine","glyph","device","side","open","anchorRef"],"emits":["openChange","update:open"],"slots":[],"react":["reactions","mine","onRemoveMine","glyph","device","side","open","onOpenChange","anchorRef","ref"]},"ChatReadList":{"props":["people"],"emits":[],"slots":[],"react":["people","ref"]},"ChatReplyQuote":{"props":["target","side","replier","onJump"],"emits":[],"slots":[],"react":["target","side","replier","onJump","ref"]},"ChatThread":{"props":["device"],"emits":[],"slots":[],"react":["children","device","aria-label","className","ref"]},"ChatVoice":{"props":["side","duration","elapsed","progress","playing","speed","onSpeedChange","levels","onSeek"],"emits":["playingChange","update:playing"],"slots":[],"react":["side","duration","elapsed","progress","playing","onPlayingChange","speed","onSpeedChange","levels","onSeek","overrides","ref"]},"Checkbox":{"props":["checked","defaultChecked","indeterminate","label","caption","bold","checkSide","state","disabled","name","value"],"emits":["checkedChange","update:checked"],"slots":["caption","label"],"react":["checked","defaultChecked","indeterminate","onCheckedChange","onChange","label","aria-label","caption","bold","checkSide","state","disabled","name","value","className","ref"]},"CheckboxMarkIndicator":{"props":["checked","indeterminate","disabled"],"emits":[],"slots":[],"react":["checked","indeterminate","disabled","className","ref"]},"Chip":{"props":["variant","size","level","theme","state","selected","defaultSelected","dropdown","selectionMode","selectionCount","counter","value","leading","photoSrc","photoAlt","trailing","popoverItems","popoverOpen","defaultPopoverOpen","popoverMultiple","onPopoverSelect","onClearSelection","popoverLabel","popoverSearch","popoverSearchValue","onPopoverSearchChange","popoverSearchPlaceholder","popoverScrollBar","onPopoverCreate","popoverCreateLabel","popoverPortal","type"],"emits":["popoverOpenChange","update:popoverOpen"],"slots":["leading","popoverCreateLabel","popoverLabel","trailing"],"react":["ref","children","variant","size","level","theme","state","selected","defaultSelected","select","dropdown","selectionMode","selectionCount","counter","value","leading","photoSrc","photoAlt","trailing","popoverItems","popoverOpen","defaultPopoverOpen","popoverMultiple","onPopoverOpenChange","onPopoverSelect","onClearSelection","popoverLabel","popoverSearch","popoverSearchValue","onPopoverSearchChange","popoverSearchPlaceholder","popoverScrollBar","onPopoverCreate","popoverCreateLabel","popoverPortal","overrides","type"]},"ChipGroup":{"props":["options","value","defaultValue","size","level","disabled"],"emits":["valueChange","update:value"],"slots":[],"react":["ref","options","value","defaultValue","onValueChange","aria-label","size","level","disabled","className","overrides"]},"ColorField":{"props":["label","helpText","labelOptional","labelTooltip","labelAction","helpTheme","helpIcon","characterLimit","error","size","state","trailing","layout","value","defaultValue","colorPicker","pickerFormat","savedColors"],"emits":["valueChange","update:value"],"slots":["characterLimit","error","helpText","label","labelAction","labelTooltip","trailing"],"react":["value","defaultValue","onValueChange","colorPicker","pickerFormat","savedColors","size","label","helpText","labelOptional","labelTooltip","labelAction","helpTheme","helpIcon","characterLimit","error","errorMessage","state","trailing","layout","className","overrides","ref"]},"ColorPicker":{"props":["value","defaultValue","format","defaultFormat","savedColors","open","onOpenChange","onClose","anchorRef"],"emits":["valueChange","update:value","formatChange","update:format","update:open"],"slots":[],"react":["value","defaultValue","onValueChange","format","defaultFormat","onFormatChange","savedColors","open","onOpenChange","onClose","anchorRef","aria-label","aria-labelledby","className","ref"]},"ColorSelector":{"props":["colors","value","aria-label","name"],"emits":["valueChange"],"slots":[],"react":["colors","value","onValueChange","onChange","aria-label","name","className","ref"]},"ColorSwatch":{"props":["color","size"],"emits":[],"slots":[],"react":["color","size","aria-label","ref"]},"ComboChart":{"props":["data","barLabel","lineLabel","format","currency","lineFormat","lineMax","height","initialIndex","showLegend","legendPosition","animate","palette"],"emits":[],"slots":[],"react":["data","barLabel","lineLabel","format","currency","lineFormat","lineMax","height","aria-label","className","ref","initialIndex","showLegend","legendPosition","animate","palette"]},"Container":{"props":["maxWidth","gutter","as"],"emits":[],"slots":[],"react":["maxWidth","gutter","as","children","ref"]},"ControlBarSelectItem":{"props":["theme","state","icon"],"emits":[],"slots":["icon"],"react":["theme","state","icon"]},"CurvePreview":{"props":["type","bounce"],"emits":[],"slots":[],"react":["type","bounce","aria-label","className","style","ref"]},"DashboardHeader":{"props":["type","subheading","title","childTitle","headingLevel"],"emits":[],"slots":["actions","center","childTitle","controls","leading","search","subheading","title","trailing"],"react":["type","leading","center","trailing","search","controls","subheading","actions","title","childTitle","headingLevel","children","overrides","ref"]},"DateField":{"props":["label","helpText","labelOptional","labelTooltip","labelAction","helpTheme","helpIcon","characterLimit","error","size","state","leading","trailing","layout","datePicker","datePickerActions","minDate","maxDate","today"],"emits":["valueChange","update:value","dateChange"],"slots":["characterLimit","error","helpText","label","labelAction","labelTooltip","leading","trailing"],"react":["label","helpText","labelOptional","labelTooltip","labelAction","helpTheme","helpIcon","characterLimit","error","errorMessage","size","state","leading","trailing","layout","className","overrides","onValueChange","ref","datePicker","datePickerActions","onDateChange","minDate","maxDate","today"]},"DatePicker":{"props":["open","value","defaultValue","range","defaultRange","month","onClose","onOpenChange","anchorRef","showActions","action","selectionMode","calendar","monthCount","device","timePicker","time","defaultTime","minDate","maxDate","events","today"],"emits":["valueChange","update:value","rangeChange","update:range","monthChange","update:month","timeChange","update:time","apply","cancel","update:open"],"slots":[],"react":["open","value","defaultValue","range","defaultRange","month","onValueChange","onChange","onRangeChange","onMonthChange","onApply","onCancel","onClose","onOpenChange","anchorRef","showActions","action","selectionMode","calendar","monthCount","device","timePicker","time","defaultTime","onTimeChange","minDate","maxDate","events","today","aria-label","aria-labelledby","className","overrides","ref"]},"DatePickerAction":{"props":["action","cancelLabel","applyLabel","cancelDisabled","applyDisabled"],"emits":["cancel","apply"],"slots":["applyLabel","cancelLabel"],"react":["action","onCancel","onApply","cancelLabel","applyLabel","cancelDisabled","applyDisabled","ref"]},"DatePickerHeader":{"props":["month","type","back","next","device"],"emits":["previous","next","monthYearClick"],"slots":[],"react":["month","onPrevious","onNext","onMonthYearClick","type","back","next","device","ref"]},"DatePickerItem":{"props":["day","date","state","event","size","device"],"emits":[],"slots":[],"react":["day","date","state","event","size","device"]},"DatePickerMonthYear":{"props":["month"],"emits":["submit","cancel"],"slots":[],"react":["month","onSubmit","onCancel","ref"]},"DatePickerSheet":{"props":["open","title","header","onEdit","selectionMode","value","defaultValue","range","defaultRange","minDate","maxDate","events","today","monthCount","summary","applyLabel","cancelLabel"],"emits":["openChange","update:open","close","clear","cancel","apply","update:value","update:range","valueChange","rangeChange"],"slots":["applyLabel","cancelLabel","summary","title"],"react":["open","isOpen","onOpenChange","onClose","title","header","onEdit","onClear","selectionMode","value","defaultValue","range","defaultRange","onApply","onValueChange","onRangeChange","onCancel","minDate","maxDate","events","today","monthCount","summary","applyLabel","cancelLabel","className","overrides","ref"]},"DatePickerTimePicker":{"props":["type","value","device"],"emits":["valueChange","update:value"],"slots":[],"react":["type","value","onValueChange","device","ref"]},"DescriptionItem":{"props":["term","description","emphasis"],"emits":[],"slots":["action","description","term"],"react":["term","description","action","emphasis","className","ref"]},"DescriptionList":{"props":["items","layout","divider","stackBelow"],"emits":[],"slots":[],"react":["items","layout","divider","stackBelow","children","ref"]},"Dialog":{"props":["open","title","headingLevel","description","theme","icon","primaryAction","secondaryAction","tertiaryAction","actionsDirection","dismissible"],"emits":["openChange","update:open","close"],"slots":["description","icon","primaryAction","secondaryAction","tertiaryAction","title"],"react":["open","isOpen","onOpenChange","onClose","title","headingLevel","description","theme","icon","primaryAction","secondaryAction","tertiaryAction","actionsDirection","children","dismissible","className","overrides","ref"]},"Divider":{"props":["color","orientation","dashed","decorative"],"emits":[],"slots":[],"react":["color","orientation","dashed","decorative","className","ref"]},"DockIcon":{"props":["icon","emoji","size","theme","background","label"],"emits":[],"slots":["emoji"],"react":["icon","emoji","size","theme","background","label","className","ref"]},"DonutChart":{"props":["data","format","currency","size","value","label","totalPosition","showPercent","showLegend","legendPosition","animate","palette"],"emits":[],"slots":["label","value"],"react":["data","format","currency","size","aria-label","value","label","totalPosition","showPercent","showLegend","legendPosition","className","ref","animate","palette"]},"EmptyState":{"props":["title","headingLevel","compactTitle","size","illustration","icon","primaryAction","secondaryAction"],"emits":[],"slots":["icon","illustration","title"],"react":["ref","title","headingLevel","compactTitle","children","size","illustration","icon","primaryAction","secondaryAction","className","overrides"]},"EmptyStateIllustration":{"props":["icon","size"],"emits":[],"slots":["icon"],"react":["icon","size","ref"]},"FileIcon":{"props":["format","size","title"],"emits":[],"slots":[],"react":["format","size","title","ref"]},"FileUpload":{"props":["label","helpText","error","type","buttonSize","text","caption","accept","multiple","files","thumbnail","onRemove","onReplace","onRetry","buttonLabel","extended"],"emits":["filesAdd"],"slots":["buttonLabel","caption","error","helpText","label","text"],"react":["label","helpText","error","type","buttonSize","text","caption","accept","multiple","onFilesAdd","files","thumbnail","onRemove","onReplace","onRetry","buttonLabel","extended","className","overrides","ref"]},"Flag":{"props":["name","size","label"],"emits":[],"slots":[],"react":["name","size","label","ref"]},"Form":{"props":["form","onSubmit","gap","invalidMessage","noValidate"],"emits":[],"slots":[],"react":["form","onSubmit","gap","invalidMessage","noValidate","children","ref"]},"FormActions":{"props":["align","sticky","inset"],"emits":[],"slots":[],"react":["align","sticky","inset","children","ref"]},"FormField":{"props":["label","helpText","error","required","optional","labelTooltip","labelAction","controlId"],"emits":[],"slots":["error","helpText","label","labelAction","labelTooltip"],"react":["label","helpText","error","required","optional","labelTooltip","labelAction","controlId","children","overrides","ref"]},"FormFieldset":{"props":["legend","hideLegend","kind","direction","gap","helpText","error","required","optional"],"emits":[],"slots":["error","helpText","legend"],"react":["legend","hideLegend","kind","direction","gap","helpText","error","required","optional","children","overrides","ref"]},"FunnelChart":{"props":["data","format","currency","initialIndex","animate","palette"],"emits":[],"slots":[],"react":["data","format","currency","aria-label","className","ref","initialIndex","animate","palette"]},"GaugeChart":{"props":["value","max","target","actualLabel","targetLabel","caption","size","format","currency","showLegend","legendPosition","animate","palette"],"emits":[],"slots":["caption"],"react":["value","max","target","actualLabel","targetLabel","caption","size","format","currency","showLegend","legendPosition","aria-label","className","ref","animate","palette"]},"Grid":{"props":["width","height","minWidth","maxWidth","minHeight","maxHeight","alignSelf","span","rowSpan","position","constraintX","constraintY","insetTop","insetRight","insetBottom","insetLeft","sticky","surface","border","borderWeight","borderSides","borderStyle","radius","radiusTopLeft","radiusTopRight","radiusBottomRight","radiusBottomLeft","cornerSmoothing","image","imageFit","imageCrop","imageScale","gradient","opacity","blendMode","rotation","flip","effectStyle","modes","hideOn","as","columns","minColumnWidth","gap","rowGap","columnGap","align","stackBelow","padding","clip"],"emits":[],"slots":[],"react":["width","minWidth","maxWidth","alignSelf","height","minHeight","maxHeight","span","rowSpan","position","constraintX","constraintY","insetTop","insetRight","insetBottom","insetLeft","sticky","radiusTopLeft","radiusTopRight","radiusBottomRight","radiusBottomLeft","cornerSmoothing","image","imageFit","imageCrop","imageScale","gradient","surface","border","borderWeight","borderSides","borderStyle","radius","opacity","blendMode","rotation","flip","effectStyle","modes","hideOn","columns","minColumnWidth","gap","rowGap","columnGap","align","stackBelow","padding","as","children","clip","ref"]},"GroupedBarChart":{"props":["data","series","format","currency","height","initialIndex","showLegend","legendPosition","animate","palette"],"emits":[],"slots":[],"react":["data","series","format","currency","height","aria-label","className","ref","initialIndex","showLegend","legendPosition","animate","palette"]},"Heading":{"props":["width","height","minWidth","maxWidth","minHeight","maxHeight","alignSelf","tone","truncate","align","verticalAlign","wrap","tabularNumbers","level","textStyle"],"emits":[],"slots":[],"react":["width","minWidth","maxWidth","alignSelf","height","minHeight","maxHeight","level","textStyle","tone","truncate","align","verticalAlign","wrap","tabularNumbers","children","ref"]},"HeadingField":{"props":["headingSize","multiline","status"],"emits":["valueChange","update:value"],"slots":[],"react":["headingSize","multiline","onValueChange","status","ref"]},"HeatmapChart":{"props":["rows","columns","values","format","currency","max","showLegend","animate"],"emits":[],"slots":[],"react":["rows","columns","values","format","currency","max","aria-label","showLegend","className","ref","animate"]},"Icon":{"props":["name","size","tone","title","decorative"],"emits":[],"slots":[],"react":["name","size","tone","title","decorative"]},"IconButton":{"props":["icon","level","tooltip","size","appearance","state","type"],"emits":[],"slots":["icon","tooltip"],"react":["icon","level","variant","size","appearance","state","tooltip","overrides","ref","type"]},"Image":{"props":["src","alt","ratio","fit","frame","radius","radiusTopLeft","radiusTopRight","radiusBottomRight","radiusBottomLeft","loading","caption"],"emits":[],"slots":["caption"],"react":["radiusTopLeft","radiusTopRight","radiusBottomRight","radiusBottomLeft","src","alt","ratio","fit","frame","radius","loading","caption","className","style","ref"]},"InlineMessage":{"props":["theme","title","icon","action","onClose","closeLabel"],"emits":[],"slots":["action","icon","title"],"react":["theme","status","title","children","icon","action","onClose","closeLabel","className","ref","overrides"]},"InputConditionItem":{"props":["label","state"],"emits":[],"slots":["label"],"react":["label","state","ref"]},"InputConditions":{"props":["state"],"emits":[],"slots":[],"react":["children","state","ref"]},"InputContent":{"props":["size","state","text","cursor"],"emits":[],"slots":["text"],"react":["size","state","text","cursor","ref"]},"InputField":{"props":["label","helpText","labelOptional","labelTooltip","labelAction","helpTheme","helpIcon","characterLimit","error","size","state","leading","trailing","layout"],"emits":["valueChange","update:value"],"slots":["characterLimit","error","helpText","label","labelAction","labelTooltip","leading","trailing"],"react":["label","helpText","labelOptional","labelTooltip","labelAction","helpTheme","helpIcon","characterLimit","error","errorMessage","size","state","leading","trailing","layout","className","overrides","onValueChange","ref"]},"InputHelpText":{"props":["id","theme","icon","characterLimit"],"emits":[],"slots":["characterLimit"],"react":["id","children","theme","icon","characterLimit","ref"]},"InputLabel":{"props":["id","labelId","optional","tooltip","action","disabled"],"emits":[],"slots":["action","tooltip"],"react":["id","labelId","children","optional","tooltip","action","disabled","ref"]},"InputLeadingTrailing":{"props":["size","active","icon","flag","label","showLabel","dropdown","showDropdown","options","value","popoverLabel","align","disabled","interactive","onClick"],"emits":["valueChange","update:value"],"slots":["flag","icon","label"],"react":["size","active","icon","flag","label","showLabel","dropdown","showDropdown","children","options","value","onValueChange","popoverLabel","align","disabled","interactive","onClick","aria-label","aria-haspopup","aria-expanded","ref"]},"Kanban":{"props":["columns","value","defaultValue","renderCard","getCardLabel","onAdd","addLabel","emptyText","headingLevel"],"emits":["update:value","valueChange"],"slots":["emptyText","renderCard"],"react":["ref","columns","value","defaultValue","onValueChange","renderCard","getCardLabel","onAdd","addLabel","emptyText","headingLevel","aria-label","className"]},"KanbanCard":{"props":["title","project","projectIcon","priority","assignees","assigneesMax","menu","menuLabel","flat","state"],"emits":[],"slots":["labels","menu","project","projectIcon","title"],"react":["ref","title","labels","project","projectIcon","priority","assignees","assigneesMax","menu","menuLabel","flat","state","children","className"]},"KanbanColumn":{"props":["status","title","count","headingLevel","onAdd","addLabel","emptyText","dropTarget"],"emits":[],"slots":["emptyText","title"],"react":["ref","status","title","count","headingLevel","onAdd","addLabel","emptyText","dropTarget","children","className"]},"LineChart":{"props":["data","label","compare","format","currency","height","initialIndex","curve","fill","showLegend","legendPosition","animate","showAverage"],"emits":[],"slots":[],"react":["data","label","compare","format","currency","height","aria-label","className","ref","initialIndex","curve","fill","showLegend","legendPosition","animate","showAverage"]},"Link":{"props":["href","external","underline","tone","visited","as"],"emits":[],"slots":[],"react":["href","external","underline","tone","visited","as","children","ref"]},"List":{"props":["inset"],"emits":[],"slots":[],"react":["ref","children","inset","aria-label","className"]},"ListBox":{"props":["theme","color","surface","as","width","minWidth","maxWidth","alignSelf","span","rowSpan"],"emits":[],"slots":["footer","header"],"react":["width","minWidth","maxWidth","alignSelf","span","rowSpan","ref","header","children","footer","theme","color","surface","as","className"]},"ListItem":{"props":["title","titleLines","caption","leading","value","valueCaption","valueTone","selected","onClick","href","as"],"emits":[],"slots":["caption","leading","title","trailing","value","valueCaption"],"react":["ref","title","titleLines","caption","leading","value","valueCaption","valueTone","trailing","children","selected","onClick","href","as","className","overrides"]},"Menu":{"props":["items","align","open","defaultOpen"],"emits":["select","openChange","update:open"],"slots":["trigger"],"react":["trigger","items","children","onSelect","align","open","defaultOpen","onOpenChange","aria-label","className","overrides"]},"MenuGroup":{"props":["label"],"emits":[],"slots":[],"react":["label","children","className"]},"MenuItem":{"props":["id","label","icon","caption","shortcut","danger","disabled"],"emits":["select"],"slots":["caption","icon"],"react":["id","label","icon","caption","shortcut","danger","disabled","onSelect","className"]},"MenuSeparator":{"props":[],"emits":[],"slots":[],"react":["className"]},"Metric":{"props":["label","value","trend","icon","iconTheme","iconBackground","iconEmoji","size","variant","iconSize","metricColor","counter","labelIcon","hint"],"emits":[],"slots":["action","counter","custom","hint","iconEmoji","label","labelIcon","value"],"react":["label","value","trend","icon","iconTheme","iconBackground","iconEmoji","size","variant","action","iconSize","custom","metricColor","counter","labelIcon","hint","className","ref","overrides"]},"MetricCard":{"props":["type","variant","label","value","trend","icon","iconTheme","iconBackground","iconEmoji","size","iconSize","metricColor","counter","labelIcon","theme","color","surface","subAction","spacing","series","seriesLabel","goal","comparison","categories","format","currency","headingLevel","animate","span","rowSpan","hint"],"emits":[],"slots":["action","counter","custom","footer","hint","iconEmoji","label","labelIcon","subAction","value"],"react":["variant","value","theme","color","surface","subAction","spacing","ref","type","series","seriesLabel","goal","comparison","categories","format","currency","footer","headingLevel","animate","span","rowSpan","label","trend","icon","iconTheme","iconBackground","iconEmoji","size","action","iconSize","custom","metricColor","counter","labelIcon","hint","className","overrides"]},"MetricTrend":{"props":["trend","content","subLabel"],"emits":[],"slots":["subLabel"],"react":["trend","content","subLabel","children","ref"]},"ModalActions":{"props":["primaryAction","secondaryAction","tertiaryAction","direction","submitPrimary"],"emits":["default"],"slots":["primaryAction","secondaryAction","tertiaryAction"],"react":["primaryAction","secondaryAction","tertiaryAction","direction","onDefault","submitPrimary","className","overrides","ref"]},"ModalForm":{"props":["open","title","headingLevel","description","layout","header","closeButton","closeLabel","primaryAction","secondaryAction","tertiaryAction","actionsDirection","onSubmit","noValidate","invalidMessage","dismissible"],"emits":["openChange","update:open","close"],"slots":["description","primaryAction","secondaryAction","side","tertiaryAction","title","top"],"react":["open","isOpen","onOpenChange","onClose","title","headingLevel","description","layout","side","top","header","aria-label","aria-labelledby","closeButton","closeLabel","children","primaryAction","secondaryAction","tertiaryAction","actionsDirection","onSubmit","noValidate","invalidMessage","dismissible","className","overrides","ref"]},"NpsScale":{"props":["scale","value","lowLabel","highLabel"],"emits":["update:value","valueChange"],"slots":["highLabel","lowLabel"],"react":["scale","value","onValueChange","onChange","lowLabel","highLabel","aria-label","className","overrides","ref"]},"NumberField":{"props":["label","helpText","labelOptional","labelTooltip","labelAction","helpTheme","helpIcon","characterLimit","error","size","state","leading","trailing","layout","align","value","defaultValue","min","max","step","decrementLabel","incrementLabel"],"emits":["valueChange","update:value"],"slots":["characterLimit","error","helpText","label","labelAction","labelTooltip","leading","trailing"],"react":["align","value","defaultValue","onValueChange","min","max","step","decrementLabel","incrementLabel","label","helpText","labelOptional","labelTooltip","labelAction","helpTheme","helpIcon","characterLimit","error","errorMessage","size","state","leading","trailing","layout","className","overrides","ref"]},"OpinionScale":{"props":["scale","value","labels"],"emits":["update:value","valueChange"],"slots":["labels"],"react":["scale","value","onValueChange","onChange","labels","aria-label","className","ref"]},"PageHeader":{"props":["title","childTitle","description","eyebrow","back","headingLevel"],"emits":[],"slots":["actions","breadcrumbs","childTitle","description","eyebrow","meta","tabs","title","trailing"],"react":["title","childTitle","description","breadcrumbs","eyebrow","actions","meta","trailing","tabs","back","headingLevel","overrides","ref"]},"Pagination":{"props":["page","defaultPage","theme","pageCount","pageSize","defaultPageSize","total","pageSizeOptions","size"],"emits":["valueChange","pageChange","update:page","pageSizeChange","update:pageSize"],"slots":[],"react":["page","defaultPage","onValueChange","onPageChange","theme","pageCount","pageSize","defaultPageSize","total","pageSizeOptions","onPageSizeChange","size","aria-label","className","ref","overrides"]},"PaginationItem":{"props":["page","size","level","selected","optional"],"emits":[],"slots":[],"react":["page","size","level","selected","optional","ref"]},"Popover":{"props":["open","label","search","searchValue","searchPlaceholder","onSearchChange","scrollBar","items","emptyState","autoFocus","onOpenChange","anchorRef","searchClearable","align","placement","multiple","width","maxWidth"],"emits":["select","update:open"],"slots":["emptyState","label"],"react":["open","label","aria-label","aria-labelledby","search","searchValue","searchPlaceholder","onSearchChange","scrollBar","items","onSelect","children","emptyState","autoFocus","onOpenChange","anchorRef","searchClearable","align","placement","multiple","width","maxWidth","overrides","ref"]},"PopoverBulkAction":{"props":["theme"],"emits":[],"slots":[],"react":["theme"]},"PopoverBulkActionDivider":{"props":[],"emits":[],"slots":[],"react":[]},"PopoverBulkActionGroup":{"props":[],"emits":[],"slots":[],"react":[]},"PopoverBunkAction":{"props":["theme"],"emits":[],"slots":[],"react":["theme"]},"PopoverBunkActionDivider":{"props":[],"emits":[],"slots":[],"react":[]},"PopoverBunkActionGroup":{"props":[],"emits":[],"slots":[],"react":[]},"PopoverItem":{"props":["item","label","caption","leading","trailing","selected","disabled","theme","function","state","control","itemRole"],"emits":["select"],"slots":["caption","item","label","leading","trailing"],"react":["item","label","caption","leading","trailing","selected","disabled","theme","function","state","control","itemRole","onSelect","ref"]},"PopoverManualAddNew":{"props":["open","searchPlaceholder","onSearchChange","scrollBar","emptyState","autoFocus","onOpenChange","anchorRef","searchClearable","align","placement","multiple","width","maxWidth","items","label","searchValue","createLabel"],"emits":["select","create"],"slots":["createLabel","label"],"react":["label","createLabel","onCreate","items"]},"PopoverSearch":{"props":["open","label","searchValue","searchPlaceholder","onSearchChange","scrollBar","items","emptyState","autoFocus","onOpenChange","anchorRef","searchClearable","align","placement","multiple","width","maxWidth"],"emits":["select"],"slots":[],"react":[]},"ProgressBar":{"props":["value","theme","layout","label","valueLabel","aria-label","scale"],"emits":[],"slots":["label","valueLabel"],"react":["value","theme","layout","label","valueLabel","aria-label","scale","className","ref"]},"ProgressCircle":{"props":["value","theme","label","aria-label","decorative"],"emits":[],"slots":["label"],"react":["value","theme","label","aria-label","decorative","className","ref"]},"PropertyDate":{"props":["value","defaultValue","format","minDate","maxDate","placeholder","readOnly","state"],"emits":["valueChange","update:value"],"slots":["placeholder"],"react":["ref","placeholder","readOnly","state","aria-label","className","value","defaultValue","onValueChange","format","minDate","maxDate"]},"PropertyField":{"props":["label","icon","action"],"emits":[],"slots":["icon","label"],"react":["ref","label","icon","action","children","className"]},"PropertyPeople":{"props":["options","value","defaultValue","addLabel","popoverLabel","placeholder","readOnly","state","single"],"emits":["valueChange","update:value"],"slots":["placeholder","popoverLabel"],"react":["ref","placeholder","readOnly","state","aria-label","className","options","value","defaultValue","onValueChange","addLabel","popoverLabel","single"]},"PropertySelect":{"props":["options","value","defaultValue","popoverLabel","placeholder","readOnly","state"],"emits":["valueChange","update:value"],"slots":["placeholder","popoverLabel"],"react":["ref","placeholder","readOnly","state","aria-label","className","options","value","defaultValue","onValueChange","popoverLabel"]},"PropertyStatus":{"props":["value","defaultValue","statuses","labels","progress","popoverLabel","placeholder","readOnly","state"],"emits":["valueChange","update:value"],"slots":["labels","placeholder","popoverLabel"],"react":["ref","placeholder","readOnly","state","aria-label","className","value","defaultValue","onValueChange","statuses","labels","progress","popoverLabel"]},"PropertyTags":{"props":["options","value","defaultValue","addLabel","popoverLabel","placeholder","readOnly","state","onCreate"],"emits":["valueChange","update:value"],"slots":["placeholder","popoverLabel"],"react":["ref","placeholder","readOnly","state","aria-label","className","options","value","defaultValue","onValueChange","addLabel","popoverLabel","onCreate"]},"PropertyText":{"props":["value","defaultValue","placeholder","readOnly","state"],"emits":["valueChange","update:value"],"slots":["placeholder"],"react":["ref","placeholder","readOnly","state","aria-label","className","value","defaultValue","onValueChange"]},"RadialChart":{"props":["data","max","format","currency","size","value","label","showLegend","legendPosition","animate","palette"],"emits":[],"slots":["label","value"],"react":["data","max","format","currency","size","aria-label","value","label","showLegend","legendPosition","className","ref","animate","palette"]},"RadioButton":{"props":["checked","defaultChecked","label","caption","bold","radioSide","state","disabled","name","value"],"emits":["checkedChange","update:checked"],"slots":["caption","label"],"react":["checked","defaultChecked","onCheckedChange","onChange","label","aria-label","caption","bold","radioSide","state","disabled","name","value","className","ref"]},"Rating":{"props":["value","defaultValue","max","size","theme","name","disabled"],"emits":["update:value","valueChange"],"slots":[],"react":["value","defaultValue","onValueChange","onChange","max","size","theme","aria-label","name","disabled","className","ref"]},"RatingDisplay":{"props":["value","max","size","theme","label"],"emits":[],"slots":[],"react":["value","max","size","theme","label","className","ref"]},"RichTextEditorBar":{"props":["theme","active","disabled","blockType","controls"],"emits":["command","blockTypeChange"],"slots":[],"react":["theme","active","disabled","blockType","onBlockTypeChange","onCommand","controls","aria-label","className","ref"]},"RichTextField":{"props":["label","helpText","labelOptional","labelTooltip","labelAction","helpTheme","helpIcon","characterLimit","error","state","id","size","value","defaultValue","placeholder","readOnly","required","maxLength","editorBar","editorBarTheme"],"emits":["valueChange","update:value","focus","blur"],"slots":["characterLimit","error","helpText","label","labelAction","labelTooltip"],"react":["id","size","value","defaultValue","onValueChange","placeholder","readOnly","required","maxLength","editorBar","editorBarTheme","onFocus","onBlur","ref","label","helpText","labelOptional","labelTooltip","labelAction","helpTheme","helpIcon","characterLimit","error","errorMessage","state","className","overrides"]},"ScheduleDayPlanner":{"props":["events","value","defaultValue","title","titleLevel","onMonthClick","onCardMenu","startHour","endHour","now","today","device"],"emits":["valueChange","update:value"],"slots":["title"],"react":["events","value","defaultValue","onValueChange","title","titleLevel","onMonthClick","onCardMenu","startHour","endHour","now","today","device","overrides","ref"]},"ScheduleEventCard":{"props":["title","status","time","color","attendees","note","onMenuClick","menuLabel"],"emits":[],"slots":["note","status","time","title"],"react":["title","status","time","color","attendees","note","onMenuClick","menuLabel","overrides","ref"]},"ScheduleHourLabel":{"props":["hour","now"],"emits":[],"slots":["hour"],"react":["hour","now","ref"]},"ScheduleItinerary":{"props":["stops","title","now","device"],"emits":[],"slots":["title"],"react":["stops","title","now","device","overrides","ref"]},"ScheduleItineraryItem":{"props":["start","duration","title","meta","status","connector"],"emits":[],"slots":["duration","meta","start","title"],"react":["start","duration","title","meta","status","connector","overrides","ref"]},"ScheduleResource":{"props":["name","meta","type","avatarSrc","avatarTheme","icon","device"],"emits":[],"slots":["meta","name"],"react":["name","meta","type","avatarSrc","avatarTheme","icon","device","overrides","ref"]},"ScheduleResourceGrid":{"props":["resources","bookings","scale","date","startHour","endHour","now","today","resourcesLabel","onBookingClick","selectedBookingId","device"],"emits":[],"slots":["resourcesLabel"],"react":["resources","bookings","scale","date","startHour","endHour","now","today","resourcesLabel","onBookingClick","selectedBookingId","device","aria-label","overrides","ref"]},"ScheduleSlot":{"props":["time","size","checked","disabled"],"emits":[],"slots":["time"],"react":["time","size","checked","disabled","ref"]},"ScheduleSlotPicker":{"props":["slots","days","value","defaultValue","day","today","device","name"],"emits":["valueChange","update:value","dayChange","update:day"],"slots":[],"react":["slots","days","value","defaultValue","onValueChange","day","onDayChange","today","device","aria-label","name","overrides","ref"]},"Search":{"props":["variant","size","shape","label","theme","state","iconSearch","leading","trailing","clearable","placeholder","filterLabel","filterInteractive","filterHasPopup","filterExpanded","filterOptions","filterValue","filterActionLabel","disabled","shortcut"],"emits":["valueChange","update:value","clear","filterClick","filterChange"],"slots":["filterLabel","label","leading","trailing"],"react":["variant","size","shape","label","theme","state","iconSearch","leading","trailing","clearable","onValueChange","placeholder","filterLabel","filterInteractive","onFilterClick","filterHasPopup","filterExpanded","filterOptions","filterValue","onFilterChange","filterActionLabel","disabled","shortcut","onClear","overrides","ref"]},"Segmented":{"props":["options","value","defaultValue","level","size","disabled","fullWidth"],"emits":["valueChange","update:value"],"slots":[],"react":["ref","options","value","defaultValue","onValueChange","onChange","level","size","children","className","disabled","fullWidth","aria-label","overrides"]},"SegmentedItem":{"props":["selected","leading","badge","level","size","state"],"emits":[],"slots":["badge","leading"],"react":["selected","leading","badge","level","size","state"]},"SelectField":{"props":["label","helpText","labelOptional","labelTooltip","labelAction","helpTheme","helpIcon","characterLimit","error","size","state","leading","trailing","layout","options","placeholder","popoverLabel","popoverSearch","popoverSearchPlaceholder","popoverWidth","popoverOpen","defaultPopoverOpen","readOnly"],"emits":["valueChange","update:value","popoverOpenChange","update:popoverOpen","focus","blur"],"slots":["characterLimit","error","helpText","label","labelAction","labelTooltip","leading","popoverLabel","trailing"],"react":["label","helpText","labelOptional","labelTooltip","labelAction","helpTheme","helpIcon","characterLimit","error","errorMessage","size","state","leading","trailing","layout","className","overrides","options","onValueChange","placeholder","onFocus","onBlur","popoverLabel","popoverSearch","popoverSearchPlaceholder","popoverWidth","popoverOpen","defaultPopoverOpen","onPopoverOpenChange","readOnly","ref"]},"Shape":{"props":["width","height","minWidth","maxWidth","minHeight","maxHeight","alignSelf","position","constraintX","constraintY","insetTop","insetRight","insetBottom","insetLeft","sticky","radius","radiusTopLeft","radiusTopRight","radiusBottomRight","radiusBottomLeft","cornerSmoothing","image","imageFit","imageCrop","imageScale","gradient","type","operation","d","viewBox","fillRule","fill","stroke","strokeWeight","strokeAlign","arcStart","arcSweep","arcRatio","pointCount","starRatio","rotation","flip","opacity","blendMode","label"],"emits":[],"slots":[],"react":["width","minWidth","maxWidth","alignSelf","height","minHeight","maxHeight","position","constraintX","constraintY","insetTop","insetRight","insetBottom","insetLeft","sticky","radiusTopLeft","radiusTopRight","radiusBottomRight","radiusBottomLeft","cornerSmoothing","image","imageFit","imageCrop","imageScale","gradient","type","operation","children","d","viewBox","fillRule","fill","stroke","strokeWeight","strokeAlign","radius","arcStart","arcSweep","arcRatio","pointCount","starRatio","rotation","flip","opacity","blendMode","label","ref"]},"SheetCode":{"props":[],"emits":[],"slots":[],"react":["ref","children"]},"SheetKey":{"props":[],"emits":[],"slots":[],"react":["ref","children"]},"SheetKeys":{"props":["value"],"emits":[],"slots":[],"react":["ref","value"]},"SheetTable":{"props":["columns","rows","getRowId","caption","minWidth","empty"],"emits":[],"slots":["caption","empty"],"react":["ref","columns","rows","getRowId","aria-label","caption","minWidth","empty","className"]},"SidePanel":{"props":["open","onOpenChange","onClose","title","headingLevel","description","onBack","backLabel","type","size","primaryAction","secondaryAction","dismissible","closeLabel"],"emits":["update:open"],"slots":["description","headerContent","primaryAction","secondaryAction","title","top"],"react":["open","isOpen","onOpenChange","onClose","title","headingLevel","description","headerContent","top","onBack","backLabel","type","size","icon","children","primaryAction","secondaryAction","dismissible","closeLabel","className","overrides","ref"]},"Sidebar":{"props":["variant","density","collapsed","onCollapsedChange","productName","sections","selectedId","linkAs","background","divider","shadow","theme","workspaceItems","workspaceBar","railBackground","subMenuLabel","onSubMenuClose"],"emits":["itemClick","update:collapsed"],"slots":["brand","footer","headerAction","logo","logoCollapsed","productName","search","searchCollapsed","subHeader","subMenu","workspaceAction","workspaceBrand","workspaceFooter"],"react":["variant","density","collapsed","onCollapsedChange","brand","logo","logoCollapsed","productName","aria-label","sections","selectedId","linkAs","children","footer","search","searchCollapsed","onItemClick","className","overrides","background","divider","shadow","theme","subHeader","workspaceBrand","workspaceItems","workspaceFooter","workspaceAction","headerAction","workspaceBar","railBackground","subMenu","subMenuLabel","onSubMenuClose","ref"]},"SidebarMenuItem":{"props":["id","label","icon","active","selected","disabled","state","theme","dropdown","counter","notificationDot","trailingAction","href"],"emits":[],"slots":["counter","icon","trailingAction"],"react":["children","overrides","ref","id","label","icon","active","selected","disabled","state","theme","dropdown","indent","counter","notificationDot","trailingAction","href"]},"SidebarMenuSection":{"props":["label"],"emits":[],"slots":["action"],"react":["label","action","children","ref"]},"SidebarSubHeader":{"props":["title","backLabel","headingLevel"],"emits":["back"],"slots":["title"],"react":["title","onBack","backLabel","headingLevel","className","ref"]},"SidebarSubMenu":{"props":["items","sections"],"emits":["itemClick"],"slots":["search"],"react":["search","items","sections","onItemClick","children","className","ref"]},"SkeletonHeading":{"props":["size","animated"],"emits":[],"slots":[],"react":["animated","className","style","ref","size"]},"SkeletonShape":{"props":["shape","size","animated"],"emits":[],"slots":[],"react":["animated","className","style","ref","shape","size"]},"SkeletonText":{"props":["lines","animated"],"emits":[],"slots":[],"react":["animated","className","style","ref","lines"]},"Slider":{"props":["value","defaultValue","min","max","step","theme","size","disabled","icon","showLimits","valueText"],"emits":["update:value","valueChange"],"slots":["icon"],"react":["value","defaultValue","onValueChange","onChange","min","max","step","theme","size","disabled","icon","showLimits","valueText","aria-label","aria-labelledby","className","ref"]},"SliderField":{"props":["label","value","defaultValue","min","max","step","formatValue","theme","size","disabled"],"emits":["update:value","valueChange"],"slots":["label"],"react":["label","value","defaultValue","onValueChange","min","max","step","formatValue","theme","size","disabled","aria-label","className","ref"]},"Stack":{"props":["width","height","minWidth","maxWidth","minHeight","maxHeight","alignSelf","span","rowSpan","position","constraintX","constraintY","insetTop","insetRight","insetBottom","insetLeft","sticky","surface","border","borderWeight","borderSides","borderStyle","radius","radiusTopLeft","radiusTopRight","radiusBottomRight","radiusBottomLeft","cornerSmoothing","image","imageFit","imageCrop","imageScale","gradient","opacity","blendMode","rotation","flip","effectStyle","modes","hideOn","as","direction","gap","align","justify","wrap","clip","scroll","fillChildren","padding","paddingX","paddingY"],"emits":[],"slots":[],"react":["width","minWidth","maxWidth","alignSelf","height","minHeight","maxHeight","span","rowSpan","position","constraintX","constraintY","insetTop","insetRight","insetBottom","insetLeft","sticky","radiusTopLeft","radiusTopRight","radiusBottomRight","radiusBottomLeft","cornerSmoothing","image","imageFit","imageCrop","imageScale","gradient","surface","border","borderWeight","borderSides","borderStyle","radius","opacity","blendMode","rotation","flip","effectStyle","modes","hideOn","direction","gap","align","justify","wrap","clip","scroll","fillChildren","padding","paddingX","paddingY","as","children","ref"]},"StackBarChart":{"props":["data","series","format","currency","height","initialIndex","showLegend","legendPosition","animate","showAverage","palette"],"emits":[],"slots":[],"react":["data","series","format","currency","height","aria-label","className","ref","initialIndex","showLegend","legendPosition","animate","showAverage","palette"]},"Stepper":{"props":["steps","current","defaultCurrent","orientation","onStepClick"],"emits":[],"slots":[],"react":["ref","steps","children","current","defaultCurrent","orientation","onStepClick","aria-label","className","overrides"]},"StepperItem":{"props":["state","index","icon"],"emits":[],"slots":["icon"],"react":["state","index","icon","ref"]},"StepperStep":{"props":[],"emits":[],"slots":[],"react":[]},"TabItem":{"props":["value","label","icon","badge","selected","size","variant","state","type"],"emits":[],"slots":["icon","label"],"react":["ref","value","label","icon","badge","selected","size","variant","state","type"]},"TabPanel":{"props":["idPrefix","id","hidden"],"emits":[],"slots":[],"react":["idPrefix","id","children","hidden","className","ref"]},"Table":{"props":["columns","rows","getRowId","caption","selectable","selectedIds","defaultSelectedIds","editable","onCellCommit","bulkActions","sort","empty","onRowClick","currentRowId"],"emits":["sortChange","update:sort","selectionChange","update:selectedIds"],"slots":["caption","empty"],"react":["ref","columns","rows","data","getRowId","aria-label","caption","selectable","selectedIds","defaultSelectedIds","onSelectionChange","editable","onCellCommit","bulkActions","sort","onSortChange","empty","onRowClick","currentRowId","className","overrides"]},"TableActions":{"props":[],"emits":[],"slots":[],"react":["ref","children"]},"TableBadges":{"props":[],"emits":[],"slots":[],"react":["ref","children"]},"TableMedia":{"props":["caption","bold"],"emits":[],"slots":["caption","media"],"react":["ref","media","children","caption","bold"]},"TableTags":{"props":[],"emits":[],"slots":[],"react":["ref","children"]},"TableText":{"props":["caption","bold"],"emits":[],"slots":["caption"],"react":["ref","children","caption","bold"]},"TableTrend":{"props":["trend"],"emits":[],"slots":[],"react":["ref","trend","children"]},"Tabs":{"props":["items","value","defaultValue","size","variant","fullWidth","idPrefix"],"emits":["valueChange","update:value"],"slots":[],"react":["ref","items","children","value","defaultValue","onValueChange","onChange","size","variant","fullWidth","aria-label","idPrefix","className","overrides"]},"Tag":{"props":["leading","photoSrc","state","error","disabled","remove","removeLabel"],"emits":["remove"],"slots":["leading"],"react":["children","leading","photoSrc","state","error","disabled","remove","onRemove","removeLabel","ref","overrides"]},"Text":{"props":["width","height","minWidth","maxWidth","minHeight","maxHeight","alignSelf","tone","truncate","align","verticalAlign","wrap","tabularNumbers","textStyle","as","htmlFor"],"emits":[],"slots":[],"react":["width","minWidth","maxWidth","alignSelf","height","minHeight","maxHeight","textStyle","tone","as","truncate","align","verticalAlign","wrap","tabularNumbers","htmlFor","children","ref"]},"TextAreaField":{"props":["label","helpText","labelOptional","labelTooltip","labelAction","helpTheme","helpIcon","characterLimit","error","size","state","leading","trailing","rows"],"emits":["valueChange","update:value"],"slots":["characterLimit","error","helpText","label","labelAction","labelTooltip","leading","trailing"],"react":["size","onValueChange","ref","rows","label","helpText","labelOptional","labelTooltip","labelAction","helpTheme","helpIcon","characterLimit","error","errorMessage","state","leading","trailing","className","overrides"]},"TextRun":{"props":["bold","italic","underline","strikethrough","tone","textStyle"],"emits":[],"slots":[],"react":["bold","italic","underline","strikethrough","tone","textStyle","children","ref"]},"Thumbnail":{"props":["src","alt","size","shape","fit","loading"],"emits":[],"slots":[],"react":["src","alt","size","shape","fit","loading","className","style","ref"]},"TimelineActivity":{"props":["entries","today","size","device"],"emits":[],"slots":[],"react":["entries","today","size","device","overrides","ref"]},"TimelineGantt":{"props":["groups","start","weeks","today","onTaskClick","defaultCollapsed","device"],"emits":[],"slots":[],"react":["groups","start","weeks","today","onTaskClick","defaultCollapsed","device","aria-label","overrides","ref"]},"TimelineGanttBar":{"props":["title","kind","color","hideTitle","onClick"],"emits":[],"slots":["title"],"react":["title","kind","color","hideTitle","onClick","ref"]},"TimelineGanttLabel":{"props":["name","level","assignee","expanded","onToggle"],"emits":[],"slots":["name"],"react":["name","level","assignee","expanded","onToggle","ref"]},"TimelineItem":{"props":["actor","title","time","description","attachment","connector","size","marker"],"emits":[],"slots":["actor","attachment","description","time","title"],"react":["actor","title","time","description","attachment","connector","size","marker","overrides","ref"]},"TimelineMarker":{"props":["type","tone","icon","avatarName","avatarSrc","avatarTheme"],"emits":[],"slots":[],"react":["type","tone","icon","avatarName","avatarSrc","avatarTheme","overrides","ref"]},"TimelineMilestone":{"props":["date","title","description","status","orientation","connector"],"emits":[],"slots":["date","description","title"],"react":["date","title","description","status","orientation","connector","ref"]},"TimelineMilestones":{"props":["milestones","today","currentId","device"],"emits":[],"slots":[],"react":["milestones","today","currentId","device","ref"]},"Toast":{"props":["type","title","icon","action","onClose","closeLabel"],"emits":[],"slots":["action","icon","title"],"react":["type","status","title","children","icon","action","onClose","closeLabel","className","ref","overrides"]},"ToastProvider":{"props":["placement","duration","max"],"emits":[],"slots":[],"react":["placement","duration","max","children"]},"ToastStack":{"props":["toasts","placement","duration","max","inline","closeLabel"],"emits":["dismiss"],"slots":[],"react":["toasts","onDismiss","placement","duration","max","inline","closeLabel","className","ref"]},"Toggle":{"props":["checked","defaultChecked","size","icon","state","label","caption","bold","theme"],"emits":["checkedChange","update:checked"],"slots":["caption","icon","label"],"react":["checked","defaultChecked","onCheckedChange","selected","defaultSelected","size","icon","state","onSelectedChange","ref","label","caption","bold","theme"]},"ToggleButton":{"props":["checked","defaultChecked","size","icon","state"],"emits":["checkedChange","update:checked"],"slots":["icon"],"react":["checked","defaultChecked","onCheckedChange","selected","defaultSelected","size","icon","state","onSelectedChange","ref"]},"ToggleListItem":{"props":["title","caption","leading","checked","defaultChecked","disabled","toggleSize","name","as"],"emits":["checkedChange","update:checked"],"slots":["caption","leading","title"],"react":["ref","title","caption","leading","checked","defaultChecked","onCheckedChange","disabled","toggleSize","name","as","className","overrides"]},"Tooltip":{"props":["content","color","size","placement","delay","open","defaultOpen","closable","disabled"],"emits":["openChange","update:open"],"slots":["content"],"react":["content","children","color","size","placement","delay","open","defaultOpen","onOpenChange","closable","disabled","className"]},"TooltipSurface":{"props":["color","size","onClose","closeLabel"],"emits":[],"slots":[],"react":["color","size","children","onClose","closeLabel"]},"TopNavigation":{"props":["type","margin","subtitle","onTitleClick","titleMenu","titleDropdown","titleLabel","title","largeTitle","largeTitleCapline","largeTitleSubheading","headingLevel","leading","trailing","largeTitleAction","topBar","searchAction","scrollRef","scrolledType","collapsed","sticky"],"emits":[],"slots":["banner","controlBar","largeTitle","largeTitleAction","largeTitleBadges","largeTitleCapline","largeTitleSubheading","leading","searchAction","subtitle","title","titleLeading","trailing"],"react":["type","margin","subtitle","titleLeading","onTitleClick","titleMenu","titleDropdown","titleLabel","trailingGroup","title","largeTitle","largeTitleCapline","largeTitleSubheading","largeTitleBadges","headingLevel","leading","trailing","largeTitleAction","topBar","controlBar","banner","searchAction","scrollRef","scrolledType","collapsed","sticky","aria-label","className","ref"]},"TopNavigationActionButton":{"props":["action","variant","state"],"emits":[],"slots":[],"react":["action","variant","className","state","ref"]},"UploaderFileItem":{"props":["file","thumbnail","theme","onRemove","onReplace","onRetry"],"emits":[],"slots":[],"react":["file","thumbnail","theme","onRemove","onReplace","onRetry","ref"]},"VisuallyHidden":{"props":["as","focusable","href","htmlFor"],"emits":[],"slots":[],"react":["as","focusable","href","htmlFor","children","ref"]},"VoiceRecorder":{"props":["state","title","elapsed","start","end","levels","guidance","input","format","onRecord","onPause","onResume"],"emits":["finish","discard"],"slots":["format","guidance","input","title"],"react":["state","title","elapsed","start","end","levels","guidance","input","format","onRecord","onPause","onResume","onFinish","onDiscard","className","ref","overrides"]},"ZenPortalProvider":{"props":["container"],"emits":[],"slots":[],"react":["container","children"]},"ZenProvider":{"props":["theme","componentTheme","density","radius","emphasis","breakpoint","typography","brand","contrast","locale","labels","paint","syncDocument","portal","toastPlacement","as","id"],"emits":[],"slots":[],"react":["theme","componentTheme","density","radius","emphasis","breakpoint","typography","brand","contrast","locale","labels","paint","syncDocument","portal","toastPlacement","as","id","className","style","children"]}}`)},yt=`/* The shared world of the platform examples (brief: docs/research/example-rebuild-brief-2026-09-30.md §1).
   Đìzai Studio is a 48-person product studio in Ho Chi Minh City and Hanoi, the same company the HR templates show.
   Today is Wednesday, Sep 30, 2026, 10:30 am. Examples copy what they need into local state so their demos work;
   this module is read-only. A page that needs another domain (a shop checkout, a bank) keeps that data in its own file.

   It is also the \`./demo\` file every example snippet imports (plan docs/research/code-languages-plan-2026-10-03.md §11):
   an *.example.tsx imports "../../data", which the docs show as "./demo", and they offer this file as demo.ts to copy
   (examples/demoFile.ts). So it stays framework-free: no React, no DOM, types only from "@zen-ds/react", photos as plain
   imports (shown as ./media/…). Its formatters have test vectors every language port shares
   (platforms/tests/demo-vectors.json, written by npm run guidelines:build). Zen Studio edits its values in place
   (data-source.mjs), so it keeps this path. */
import type { AvatarTheme, BadgeStatusValue, BadgeTheme, CalendarEventData, ChartPoint, ChartSlice, DockIconTheme, IconName, ScheduleResourceData, ScheduleSlotData, TimelineEntryData, TimelineGroupData } from "@zen-ds/react";
import photoAlex from "../../templates/hr/assets/account-photo.jpg";
import workspaceLogo from "../../templates/hr/assets/workspace-logo.png";
import photoAva from "../../assets/media/avatar-ava.webp";
import photoBao from "../../assets/media/avatar-bao.webp";
import photoChi from "../../assets/media/avatar-chi.webp";
import photoDuy from "../../assets/media/avatar-duy.webp";
import photoEmi from "../../assets/media/avatar-emi.webp";
import photoFinn from "../../assets/media/avatar-finn.webp";
import viewerCollege from "../../assets/media/viewer-college.webp";
import mountainRoadTall from "../../assets/media/mountain-road-tall.webp";
import siteCollege from "../../assets/media/site-college.webp";
import siteRooftops from "../../assets/media/site-rooftops.webp";
import siteOldTown from "../../assets/media/site-old-town.webp";
import siteSantorini from "../../assets/media/site-santorini.webp";
import siteBridge from "../../assets/media/site-bridge.webp";
import siteCafe from "../../assets/media/site-cafe.webp";
import feedSunsetField from "../../assets/media/feed-sunset-field.webp";
import feedForestCreek from "../../assets/media/feed-forest-creek.webp";
import feedBalloonPalms from "../../assets/media/feed-balloon-palms.webp";
import feedMountainRoad from "../../assets/media/feed-mountain-road.webp";
import feedSnowPeaks from "../../assets/media/feed-snow-peaks.webp";
import feedDesert from "../../assets/media/feed-desert.webp";
import feedCoastRoad from "../../assets/media/feed-coast-road.webp";
import feedMoss from "../../assets/media/feed-moss.webp";
import canyonAntelope from "../../assets/media/canyon-antelope.webp";
import productSneakerOffwhite from "../../assets/media/product-sneaker-offwhite.webp";
import productSneakerSand from "../../assets/media/product-sneaker-sand.webp";
import productSneakerRedVioletHigh from "../../assets/media/product-sneaker-red-violet-high.webp";
import productSneakerSilver from "../../assets/media/product-sneaker-silver.webp";
import productSneakerOlive from "../../assets/media/product-sneaker-olive.webp";
import productSneakerBlack from "../../assets/media/product-sneaker-black.webp";
import productSneakerNavy from "../../assets/media/product-sneaker-navy.webp";
import productCapTrucker from "../../assets/media/product-cap-trucker.webp";
import brandSneakersOrange from "../../assets/media/brand-sneakers-orange.webp";
import mascotBurger from "../../assets/media/mascot-burger.webp";
import foodBento from "../../assets/media/food-bento.webp";
import foodHotpot from "../../assets/media/food-hotpot.webp";
import portraitRedHair from "../../assets/media/portrait-red-hair.webp";
import portraitShortHair from "../../assets/media/portrait-short-hair.webp";
import portraitCurlyHoodie from "../../assets/media/portrait-curly-hoodie.webp";
import portraitCurlyHair from "../../assets/media/portrait-curly-hair.webp";
import portraitSmile from "../../assets/media/portrait-smile.webp";
import portraitWindow from "../../assets/media/portrait-window.webp";
import portraitBlazer from "../../assets/media/portrait-blazer.webp";
import deviceCeilingLight from "../../assets/media/device-ceiling-light.webp";
import deviceAirConditioner from "../../assets/media/device-air-conditioner.webp";
import deviceSmartSpeaker from "../../assets/media/device-smart-speaker.webp";
import deviceRobotVacuum from "../../assets/media/device-robot-vacuum.webp";
import deviceRobotVacuumF4 from "../../assets/media/device-robot-vacuum-f4.webp";
import roomRollerBlind from "../../assets/media/room-roller-blind.webp";
import porchLiveView from "../../assets/media/porch-live-view.webp";
import canyonLandscapeVideo from "../../assets/media/canyon-landscape.webm";
import canyonLandscapePoster from "../../assets/media/canyon-landscape-poster.webp";
import canyonPortraitVideo from "../../assets/media/canyon-portrait.webm";
import canyonPortraitPoster from "../../assets/media/canyon-portrait-poster.webp";

/** Wednesday, Sep 30, 2026, 10:30 am: every date in the examples is relative to it. */
export const TODAY = new Date(2026, 8, 30, 10, 30);
const day = 24 * 60 * 60 * 1000;
/** A date \`days\` from today (negative = past) at an optional hour and minute. */
export const daysFromToday = (days: number, hour = 10, minute = 30) => { const d = new Date(TODAY.getTime() + days * day); d.setHours(hour, minute, 0, 0); return d; };
const minutesAgo = (m: number) => new Date(TODAY.getTime() - m * 60 * 1000);

export const studio = { name: "Đìzai Studio", domain: "dizai.studio", logo: workspaceLogo, workspace: "Đìzai Studio workspace" };

// ——— People ———————————————————————————————————————————————————————————————————————————————————
export type Team = "Design" | "Engineering" | "Delivery" | "Client Services" | "Operations";
export type Person = {
  id: string;
  name: string;
  role: string;
  team: Team;
  email: string;
  /** Avatar theme for the initials case, steady per person. People without a photo use themes whose white initials
   *  reach 3:1 on the solid fill (green, cyan, teal, orange and yellow do not). */
  theme: Exclude<AvatarTheme, "photo" | "accent">;
  /** Only some people have a photo; everyone else is an initials Avatar. */
  photo?: string;
  location: "Ho Chi Minh City" | "Hanoi" | "Singapore" | "Remote";
  /** Presence for chat-like rows. */
  online?: boolean;
};

const person = (id: string, name: string, role: string, team: Team, theme: Person["theme"], location: Person["location"], extra: Partial<Person> = {}): Person =>
  ({ id, name, role, team, theme, location, email: \`\${name.split(" ")[0].toLowerCase()}@dizai.studio\`, ...extra });

/** Alex Duong is the signed-in user (Design Lead, approver for the Design team). */
export const people = {
  alex: person("alex", "Alex Duong", "Design Lead", "Design", "indigo", "Ho Chi Minh City", { photo: photoAlex, online: true }),
  bao: person("bao", "Bao Nguyen", "Frontend Engineer", "Engineering", "teal", "Ho Chi Minh City", { photo: photoBao, online: true }),
  chi: person("chi", "Chi Tran", "Product Designer", "Design", "pink", "Hanoi", { photo: photoChi }),
  duy: person("duy", "Duy Le", "Project Manager", "Delivery", "orange", "Ho Chi Minh City", { photo: photoDuy, online: true }),
  ava: person("ava", "Ava Chen", "UX Researcher", "Design", "violet", "Singapore", { photo: photoAva }),
  emi: person("emi", "Emi Sato", "Motion Designer", "Design", "plum", "Remote", { photo: photoEmi }),
  finn: person("finn", "Finn Walsh", "Tech Lead", "Engineering", "blue", "Remote", { photo: photoFinn }),
  em: person("em", "Em Pham", "QA Engineer", "Engineering", "violet", "Hanoi"),
  gia: person("gia", "Gia Pham", "Brand Designer", "Design", "plum", "Ho Chi Minh City"),
  hana: person("hana", "Hana Kim", "Account Director", "Client Services", "crimson", "Singapore"),
  minhAnh: person("minhAnh", "Minh Anh Vo", "People Ops Manager", "Operations", "indigo", "Ho Chi Minh City"),
  linh: person("linh", "Linh Vo", "Content Strategist", "Client Services", "purple", "Hanoi"),
  khoa: person("khoa", "Khoa Bui", "Backend Engineer", "Engineering", "brown", "Hanoi"),
  mai: person("mai", "Mai Ho", "Finance Manager", "Operations", "red", "Ho Chi Minh City"),
} satisfies Record<string, Person>;
export type PersonId = keyof typeof people;
export const peopleList: Person[] = Object.values(people);
export const me = people.alex;
/** First and last name: "Bao Nguyen" → "BN", "Minh Anh Vo" → "MV" (the rule the Avatar page teaches). */
export const initials = (name: string) => { const w = name.split(/\\s+/).filter(Boolean); return (w.length > 1 ? w[0][0] + w[w.length - 1][0] : (w[0] ?? "").slice(0, 2)).toUpperCase(); };

// ——— Clients and projects ————————————————————————————————————————————————————————————————————
export type ProjectStatus = "Planning" | "Active" | "On hold" | "Completed";
export type Project = {
  id: string;
  name: string;
  client: string;
  /** Dock Icon for the project (item icons are Dock Icons). */
  icon: IconName;
  theme: DockIconTheme;
  status: ProjectStatus;
  lead: PersonId;
  members: PersonId[];
  /** 0–100 */
  progress: number;
  start: Date;
  due: Date;
  budget: number;
  spent: number;
};

export const projects: Project[] = [
  { id: "phin-loyalty", name: "Loyalty app", client: "Phin & Co", icon: "icon-mobile-line", theme: "orange", status: "Active", lead: "chi", members: ["chi", "bao", "em", "duy"], progress: 64, start: daysFromToday(-70), due: daysFromToday(33), budget: 84000, spent: 51240 },
  { id: "lumen-banking", name: "Online banking redesign", client: "Lumen Bank", icon: "icon-bank-line", theme: "blue", status: "Active", lead: "alex", members: ["alex", "ava", "finn", "khoa", "hana"], progress: 38, start: daysFromToday(-45), due: daysFromToday(76), budget: 162000, spent: 58310 },
  { id: "mekong-tracking", name: "Shipment tracking", client: "Mekong Freight", icon: "icon-truck-line", theme: "teal", status: "On hold", lead: "duy", members: ["duy", "bao", "khoa"], progress: 22, start: daysFromToday(-30), due: daysFromToday(95), budget: 56000, spent: 12880 },
  { id: "bookfair-site", name: "Book Fair 2026 website", client: "Hanoi Book Fair", icon: "icon-book-open-line", theme: "purple", status: "Completed", lead: "gia", members: ["gia", "linh", "em"], progress: 100, start: daysFromToday(-120), due: daysFromToday(-12), budget: 28000, spent: 27420 },
  { id: "zen-ds", name: "Zen design system", client: "Đìzai Studio", icon: "icon-grid-01-line", theme: "indigo", status: "Active", lead: "alex", members: ["alex", "chi", "bao", "emi", "finn"], progress: 81, start: daysFromToday(-200), due: daysFromToday(14), budget: 0, spent: 0 },
  { id: "saola-brand", name: "Brand refresh", client: "Saola Outdoor", icon: "icon-palette-line", theme: "green", status: "Planning", lead: "gia", members: ["gia", "emi", "linh"], progress: 5, start: daysFromToday(12), due: daysFromToday(110), budget: 36000, spent: 0 },
];

// ——— Tasks ——————————————————————————————————————————————————————————————————————————————————
export type TaskStatus = "To do" | "In progress" | "In review" | "Done";
export type Priority = "Low" | "Medium" | "High" | "Urgent";
export type Task = { id: string; key: string; title: string; project: string; assignee: PersonId; status: TaskStatus; priority: Priority; due: Date; comments: number };

export const tasks: Task[] = [
  { id: "t1", key: "PHIN-214", title: "Design the points history screen", project: "phin-loyalty", assignee: "chi", status: "In progress", priority: "High", due: daysFromToday(2), comments: 6 },
  { id: "t2", key: "PHIN-219", title: "Connect the rewards API to checkout", project: "phin-loyalty", assignee: "bao", status: "In review", priority: "Medium", due: daysFromToday(1), comments: 3 },
  { id: "t3", key: "PHIN-223", title: "Regression test for the Android build", project: "phin-loyalty", assignee: "em", status: "To do", priority: "Medium", due: daysFromToday(5), comments: 0 },
  { id: "t4", key: "LUM-088", title: "Run five usability sessions on transfers", project: "lumen-banking", assignee: "ava", status: "In progress", priority: "High", due: daysFromToday(3), comments: 9 },
  { id: "t5", key: "LUM-091", title: "Audit the account overview for WCAG 2.2", project: "lumen-banking", assignee: "alex", status: "To do", priority: "Urgent", due: daysFromToday(0), comments: 2 },
  { id: "t6", key: "LUM-095", title: "Spike: passkey sign-in on iOS", project: "lumen-banking", assignee: "finn", status: "Done", priority: "Low", due: daysFromToday(-2), comments: 4 },
  { id: "t7", key: "ZEN-402", title: "Add Disabled back to Input and Search", project: "zen-ds", assignee: "bao", status: "Done", priority: "Medium", due: daysFromToday(0), comments: 1 },
  { id: "t8", key: "ZEN-405", title: "Write guidelines for the Metric card", project: "zen-ds", assignee: "chi", status: "In review", priority: "Low", due: daysFromToday(6), comments: 5 },
  { id: "t9", key: "MEK-031", title: "Map the customs hold states", project: "mekong-tracking", assignee: "duy", status: "To do", priority: "Medium", due: daysFromToday(9), comments: 0 },
  { id: "t10", key: "SAO-004", title: "Moodboard for the outdoor range", project: "saola-brand", assignee: "gia", status: "In progress", priority: "Medium", due: daysFromToday(7), comments: 2 },
];

// ——— Files ——————————————————————————————————————————————————————————————————————————————————
export type StudioFile = { id: string; name: string; bytes: number; owner: PersonId; project: string; updated: Date };
export const files: StudioFile[] = [
  { id: "f1", name: "Loyalty app – points history.fig", bytes: 18_400_000, owner: "chi", project: "phin-loyalty", updated: minutesAgo(13) },
  { id: "f2", name: "Usability plan – transfers.pdf", bytes: 1_240_000, owner: "ava", project: "lumen-banking", updated: daysFromToday(-1, 16, 5) },
  { id: "f3", name: "Rewards API contract.json", bytes: 86_000, owner: "bao", project: "phin-loyalty", updated: daysFromToday(-2, 9, 40) },
  { id: "f4", name: "Q3 studio report.xlsx", bytes: 2_310_000, owner: "mai", project: "zen-ds", updated: daysFromToday(-5, 14, 20) },
  { id: "f5", name: "Brand refresh kickoff.key", bytes: 42_700_000, owner: "gia", project: "saola-brand", updated: daysFromToday(-16, 11, 0) },
  { id: "f6", name: "Book Fair launch video.mp4", bytes: 214_000_000, owner: "emi", project: "bookfair-site", updated: daysFromToday(-20, 17, 45) },
];

// ——— Invoices ———————————————————————————————————————————————————————————————————————————————
export type InvoiceStatus = "Draft" | "Sent" | "Paid" | "Overdue";
export type Invoice = { id: string; number: string; client: string; project: string; amount: number; status: InvoiceStatus; issued: Date; due: Date };
export const invoices: Invoice[] = [
  { id: "i1", number: "INV-2026-0142", client: "Phin & Co", project: "phin-loyalty", amount: 21000, status: "Sent", issued: daysFromToday(-5), due: daysFromToday(25) },
  { id: "i2", number: "INV-2026-0141", client: "Lumen Bank", project: "lumen-banking", amount: 40500, status: "Paid", issued: daysFromToday(-18), due: daysFromToday(12) },
  { id: "i3", number: "INV-2026-0139", client: "Mekong Freight", project: "mekong-tracking", amount: 12880, status: "Overdue", issued: daysFromToday(-44), due: daysFromToday(-14) },
  { id: "i4", number: "INV-2026-0138", client: "Hanoi Book Fair", project: "bookfair-site", amount: 9140.5, status: "Paid", issued: daysFromToday(-50), due: daysFromToday(-20) },
  { id: "i5", number: "INV-2026-0143", client: "Saola Outdoor", project: "saola-brand", amount: 12000, status: "Draft", issued: TODAY, due: daysFromToday(30) },
];

// ——— Activity ——————————————————————————————————————————————————————————————————————————————
export type Activity = { id: string; actor: PersonId; verb: string; object: string; at: Date; unread?: boolean };
export const activity: Activity[] = [
  { id: "a1", actor: "chi", verb: "commented on", object: "Design the points history screen", at: minutesAgo(0.5), unread: true },
  { id: "a2", actor: "bao", verb: "asked you to review", object: "Connect the rewards API to checkout", at: minutesAgo(13), unread: true },
  { id: "a3", actor: "hana", verb: "shared", object: "Lumen Bank SOW v3", at: daysFromToday(0, 9, 12), unread: true },
  { id: "a4", actor: "duy", verb: "moved Shipment tracking to", object: "On hold", at: daysFromToday(-1, 16, 40) },
  { id: "a5", actor: "minhAnh", verb: "approved your leave for", object: "Oct 12 – Oct 14, 2026", at: daysFromToday(-2, 11, 5) },
  { id: "a6", actor: "mai", verb: "marked as paid", object: "INV-2026-0141", at: daysFromToday(-8, 15, 30) },
];

// ——— Workflow step → BadgeStatus (a task's and a project's step; the label stays the data's word) ————————————
export const taskStep: Record<TaskStatus, BadgeStatusValue> = { "To do": "to-do", "In progress": "in-progress", "In review": "in-review", Done: "done" };
export const projectStep: Record<ProjectStatus, BadgeStatusValue> = { Planning: "to-do", Active: "in-progress", "On hold": "blocked", Completed: "done" };
/** An Active project's ring shows its real progress; the other steps draw their own (to do empty, done full). */
export const projectProgress = (project: { status: ProjectStatus; progress?: number }) => (project.status === "Active" ? project.progress : undefined);

// ——— Status → Badge theme (one vocabulary per domain, always a Badge) ——————————————————————
export const invoiceStatusTheme: Record<InvoiceStatus, BadgeTheme> = { Draft: "neutral", Sent: "blue", Paid: "green", Overdue: "red" };
export const priorityTheme: Record<Priority, BadgeTheme> = { Low: "neutral", Medium: "yellow", High: "red", Urgent: "red" };

// ——— Formatters (brief §3: month names, the timestamp ladder, full amounts in tables) ————————
const month = (d: Date) => d.toLocaleString("en-US", { month: "short" });
/** "Oct 12, 2026" */
export const formatDate = (d: Date) => \`\${month(d)} \${d.getDate()}, \${d.getFullYear()}\`;
/** "Oct 12" (this year only; use formatDate across years). */
export const formatDay = (d: Date) => \`\${month(d)} \${d.getDate()}\`;
/** "Oct 12 – Oct 14, 2026" · across years "Dec 30, 2026 – Jan 2, 2027". */
export const formatRange = (a: Date, b: Date) => a.getFullYear() === b.getFullYear() ? \`\${formatDay(a)} – \${formatDate(b)}\` : \`\${formatDate(a)} – \${formatDate(b)}\`;
/** "10:30 am" */
export const formatTime = (d: Date) => { const h = d.getHours(); return \`\${h % 12 || 12}:\${String(d.getMinutes()).padStart(2, "0")} \${h < 12 ? "am" : "pm"}\`; };
/** The timestamp ladder: Just now · 13 minutes ago · 10:30 am · Yesterday at 10:30 am · Friday at 10:30 am · Sep 14 at 10:30 am · Sep 14, 2025. */
export function formatRelative(d: Date, now = TODAY) {
  const minutes = Math.floor((now.getTime() - d.getTime()) / 60000);
  if (minutes < 1) return "Just now";
  if (minutes < 60) return \`\${minutes} \${minutes === 1 ? "minute" : "minutes"} ago\`;
  const startOf = (x: Date) => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime();
  const days = Math.round((startOf(now) - startOf(d)) / day);
  if (days === 0) return formatTime(d);
  if (days === 1) return \`Yesterday at \${formatTime(d)}\`;
  if (days < 7) return \`\${d.toLocaleString("en-US", { weekday: "long" })} at \${formatTime(d)}\`;
  if (d.getFullYear() === now.getFullYear()) return \`\${formatDay(d)} at \${formatTime(d)}\`;
  return formatDate(d);
}
/** "Due today" · "Due tomorrow" · "Due in 5 days" · "2 days overdue". */
export function formatDue(d: Date, now = TODAY) {
  const startOf = (x: Date) => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime();
  const days = Math.round((startOf(d) - startOf(now)) / day);
  if (days === 0) return "Due today";
  if (days === 1) return "Due tomorrow";
  if (days > 1) return \`Due in \${days} days\`;
  return \`\${-days} \${days === -1 ? "day" : "days"} overdue\`;
}
/** "$1,280.40" · whole amounts keep no decimals unless \`cents\` ("$12,000" / "$12,000.00"). Tables never abbreviate. */
export const formatMoney = (n: number, cents = !Number.isInteger(n)) => n.toLocaleString("en-US", { style: "currency", currency: "USD", minimumFractionDigits: cents ? 2 : 0, maximumFractionDigits: cents ? 2 : 0 });
/** "$20.5K" — charts and KPI tiles only. */
export const formatCompactMoney = (n: number) => \`$\${new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 }).format(n)}\`;
/** "4.2 MB" · "86 KB" · "214 MB" */
export function formatBytes(bytes: number) {
  const units = ["B", "KB", "MB", "GB"];
  let v = bytes, i = 0;
  while (v >= 1000 && i < units.length - 1) { v /= 1000; i++; }
  return \`\${v >= 100 || i === 0 ? Math.round(v) : v.toFixed(1).replace(/\\.0$/, "")} \${units[i]}\`;
}
export const projectById = (id: string) => projects.find((p) => p.id === id)!;

// ——— Studio months (one series for the Metric and Chart pages) ——————————————————————————————————
export type StudioMonth = { id: string; label: string; month: string; invoiced: number; collected: number };
/** What the studio invoiced and collected, Oct 2025 – Sep 2026 (Q2 $262,500 · Q3 $296,800, +13%; September +9%). */
export const studioMonths: StudioMonth[] = ([
  ["oct", "Oct", "October 2025", 71200, 69800], ["nov", "Nov", "November 2025", 76500, 72400], ["dec", "Dec", "December 2025", 68900, 70100],
  ["jan", "Jan", "January 2026", 74300, 66900], ["feb", "Feb", "February 2026", 79600, 77200], ["mar", "Mar", "March 2026", 85100, 81300],
  ["apr", "Apr", "April 2026", 82300, 79500], ["may", "May", "May 2026", 91800, 90100], ["jun", "Jun", "June 2026", 88400, 86000],
  ["jul", "Jul", "July 2026", 94100, 91700], ["aug", "Aug", "August 2026", 97000, 95800], ["sep", "Sep", "September 2026", 105700, 88300],
] as const).map(([id, label, month, invoiced, collected]) => ({ id, label, month, invoiced, collected }));
/** Billable hours per team, Apr – Sep 2026; a month's teams add up to the studio total (Jul 6,490 · Aug 5,670 · Sep 5,900 h). */
export const studioTeamHours: { label: string; design: number; engineering: number; delivery: number; clientServices: number }[] = [
  { label: "Apr", design: 2500, engineering: 1880, delivery: 700, clientServices: 480 },
  { label: "May", design: 2510, engineering: 1880, delivery: 700, clientServices: 480 },
  { label: "Jun", design: 2720, engineering: 2040, delivery: 770, clientServices: 520 },
  { label: "Jul", design: 2920, engineering: 2190, delivery: 820, clientServices: 560 },
  { label: "Aug", design: 2550, engineering: 1910, delivery: 720, clientServices: 490 },
  { label: "Sep", design: 2650, engineering: 1990, delivery: 750, clientServices: 510 },
];

// ——— Zen workspace plans (one price list for every billing example) ——————————————————————————————
export type PlanId = "starter" | "team" | "business";
export type Plan = { id: PlanId; name: string; seatMonthly: number; seatYearly: number; summary: string };
/** Per seat: monthly, or yearly at 20% off. Đìzai Studio is on Business with 48 seats ($1,152 a month). */
export const plans: Plan[] = [
  { id: "starter", name: "Starter", seatMonthly: 0, seatYearly: 0, summary: "For personal projects" },
  { id: "team", name: "Team", seatMonthly: 12, seatYearly: 115.2, summary: "For growing teams" },
  { id: "business", name: "Business", seatMonthly: 24, seatYearly: 230.4, summary: "For studios and agencies" },
];
export const workspacePlan = { plan: "business" as PlanId, seats: 48, billing: "monthly" as "monthly" | "yearly" };

// ——— Leave (one set of requests for approvals, calendars and activity) ———————————————————————————
export type LeaveKind = "Annual leave" | "Sick leave" | "Unpaid leave";
export type LeaveStatus = "Pending" | "Approved" | "Declined" | "Cancelled";
export type LeaveRequest = { id: string; person: PersonId; kind: LeaveKind; from: Date; to: Date; days: number; status: LeaveStatus; note?: string; requested: Date };
export const leaveRequests: LeaveRequest[] = [
  { id: "l1", person: "alex", kind: "Annual leave", from: new Date(2026, 9, 12), to: new Date(2026, 9, 14), days: 3, status: "Approved", note: "Family trip to Đà Lạt", requested: daysFromToday(-9, 9, 20) },
  { id: "l2", person: "chi", kind: "Annual leave", from: new Date(2026, 9, 19), to: new Date(2026, 9, 21), days: 3, status: "Pending", note: "Wedding in Hải Phòng", requested: daysFromToday(-3, 16, 45) },
  { id: "l3", person: "emi", kind: "Annual leave", from: new Date(2026, 9, 26), to: new Date(2026, 9, 27), days: 2, status: "Pending", requested: daysFromToday(-1, 11, 10) },
  { id: "l4", person: "bao", kind: "Sick leave", from: daysFromToday(-2), to: daysFromToday(-2), days: 1, status: "Approved", requested: daysFromToday(-2, 8, 5) },
  { id: "l5", person: "gia", kind: "Unpaid leave", from: new Date(2026, 10, 2), to: new Date(2026, 10, 6), days: 5, status: "Declined", note: "Overlaps the Saola kickoff", requested: daysFromToday(-6, 14, 30) },
];
/** Alex's earlier time off, newest first (before his request above): days count Monday to Friday. */
export const leaveHistory: Omit<LeaveRequest, "person" | "requested">[] = [
  { id: "sep", kind: "Sick leave", from: new Date(2026, 8, 8), to: new Date(2026, 8, 8), days: 1, status: "Approved" },
  { id: "aug", kind: "Annual leave", from: new Date(2026, 7, 18), to: new Date(2026, 7, 20), days: 3, status: "Approved" },
  { id: "apr", kind: "Annual leave", from: new Date(2026, 3, 27), to: new Date(2026, 3, 29), days: 3, status: "Approved", note: "Long weekend in Hội An" },
  { id: "mar", kind: "Unpaid leave", from: new Date(2026, 2, 16), to: new Date(2026, 2, 17), days: 2, status: "Approved", note: "Moving house" },
  { id: "feb", kind: "Annual leave", from: new Date(2026, 1, 23), to: new Date(2026, 1, 24), days: 2, status: "Approved", note: "Tết with family in Huế" },
  { id: "jan", kind: "Sick leave", from: new Date(2026, 0, 19), to: new Date(2026, 0, 19), days: 1, status: "Approved" },
  { id: "dec25", kind: "Annual leave", from: new Date(2025, 11, 22), to: new Date(2025, 11, 26), days: 5, status: "Approved" },
  { id: "nov25", kind: "Sick leave", from: new Date(2025, 10, 17), to: new Date(2025, 10, 18), days: 2, status: "Approved" },
  { id: "oct25", kind: "Annual leave", from: new Date(2025, 9, 6), to: new Date(2025, 9, 8), days: 3, status: "Cancelled" },
  { id: "aug25", kind: "Sick leave", from: new Date(2025, 7, 4), to: new Date(2025, 7, 4), days: 1, status: "Approved" },
  { id: "jul25", kind: "Annual leave", from: new Date(2025, 6, 14), to: new Date(2025, 6, 18), days: 5, status: "Approved", note: "Summer trip to Phú Quốc" },
  { id: "may25", kind: "Annual leave", from: new Date(2025, 4, 2), to: new Date(2025, 4, 2), days: 1, status: "Approved" },
  { id: "mar25", kind: "Sick leave", from: new Date(2025, 2, 10), to: new Date(2025, 2, 10), days: 1, status: "Approved" },
];
/** Alex's allowance this year and what is left after the approved requests (one set for every page). */
export const leaveBalance: Record<LeaveKind, { perYear: number; left: number } | null> = {
  "Annual leave": { perYear: 18, left: 7 },
  "Sick leave": { perYear: 12, left: 10 },
  "Unpaid leave": null,
};
export const leaveStatusTheme: Record<LeaveStatus, BadgeTheme> = { Pending: "yellow", Approved: "green", Declined: "red", Cancelled: "neutral" };

// ——— Photos (src/assets/media/CREDITS.md lists sources and licences) ————————————————————————————————————
export type Photo = { src: string; alt: string };
export const photos = {
  viewer: { src: viewerCollege, alt: "Gothic college building across a striped lawn" },
  mountainRoad: { src: mountainRoadTall, alt: "A mountain road curving above a green valley" },
  site: [
    { src: siteCollege, alt: "College courtyard" },
    { src: siteRooftops, alt: "Snowy rooftops of the old town" },
    { src: siteOldTown, alt: "Old town seen from the hill" },
    { src: siteSantorini, alt: "White houses and a windmill by the sea" },
    { src: siteBridge, alt: "Suspension bridge at dusk" },
    { src: siteCafe, alt: "Café table with a coffee" },
  ] satisfies Photo[],
  feed: [
    { src: feedSunsetField, alt: "Trees on a field at sunset" },
    { src: feedForestCreek, alt: "A creek through a green forest" },
    { src: feedBalloonPalms, alt: "A hot-air balloon over palm trees" },
    { src: feedMountainRoad, alt: "A road along a mountainside" },
    { src: feedSnowPeaks, alt: "Snow-covered peaks under clouds" },
    { src: feedDesert, alt: "Desert hills under a blue sky" },
    { src: feedCoastRoad, alt: "A wet coast road at golden hour" },
    { src: feedMoss, alt: "Moss and shrubs in soft light" },
  ] satisfies Photo[],
  /* The pictures of the Zen Figma file's ◇ Master-Layout · Example screens (the design team's example assets). */
  antelopeCanyon: { src: canyonAntelope, alt: "Sky seen through the curved red walls of Antelope Canyon" } satisfies Photo,
  /** A sneaker shop's catalogue, each on a light grey studio floor. */
  products: {
    offwhite: { src: productSneakerOffwhite, alt: "Off-white canvas slip-on sneaker with embroidered patches" },
    sand: { src: productSneakerSand, alt: "Sand low-top sneaker with blue piping and a gum sole" },
    redViolet: { src: productSneakerRedVioletHigh, alt: "Red-violet corduroy high-top sneaker" },
    silver: { src: productSneakerSilver, alt: "Silver and white sneaker with a clear blue sole" },
    olive: { src: productSneakerOlive, alt: "Olive canvas low-top sneaker with a gum sole" },
    black: { src: productSneakerBlack, alt: "Black low-top sneaker with a cream sole" },
    navy: { src: productSneakerNavy, alt: "Navy canvas low-top sneaker with a gum sole" },
    cap: { src: productCapTrucker, alt: "Black and white trucker cap with a printed logo" },
  } satisfies Record<string, Photo>,
  /** A brand's campaign photo, for a featured-brand card. */
  campaign: { src: brandSneakersOrange, alt: "Two white and tan sneakers against an orange wall" } satisfies Photo,
  food: {
    mascot: { src: mascotBurger, alt: "A smiling cartoon burger waving hello" },
    bento: { src: foodBento, alt: "Bento lunch box with grilled meat, rice, vegetables and an egg" },
    hotpot: { src: foodHotpot, alt: "Hot pot with beef, greens and noodles on a table for two" },
  } satisfies Record<string, Photo>,
  /** Studio portraits: 3:4, except the two square ones (window, blazer). */
  portraits: {
    redHair: { src: portraitRedHair, alt: "Young woman with long red hair" },
    shortHair: { src: portraitShortHair, alt: "Woman with short hair in a patterned shirt" },
    curlyHoodie: { src: portraitCurlyHoodie, alt: "Young man with curly hair in a grey hoodie" },
    curlyHair: { src: portraitCurlyHair, alt: "Woman with curly hair in a cream sweater" },
    smile: { src: portraitSmile, alt: "Smiling man in a white T-shirt" },
    window: { src: portraitWindow, alt: "Woman by a blue window frame, looking aside" },
    blazer: { src: portraitBlazer, alt: "Bearded man in a blue blazer" },
  } satisfies Record<string, Photo>,
  /** Studio people's avatar photos, for the Assets people pickers (Studio \`zen-media:avatar-<id>\`). */
  avatars: {
    bao: { src: photoBao, alt: "Bao Nguyen" },
    chi: { src: photoChi, alt: "Chi Tran" },
    duy: { src: photoDuy, alt: "Duy Le" },
  } satisfies Record<string, Photo>,
  /** Smart-home devices as cut-outs (transparent background), the bedroom window and the porch camera's view. */
  devices: {
    ceilingLight: { src: deviceCeilingLight, alt: "Round white ceiling light glowing warm white" },
    airConditioner: { src: deviceAirConditioner, alt: "White wall-mounted air conditioner" },
    smartSpeaker: { src: deviceSmartSpeaker, alt: "Round grey smart speaker with a coloured light on top" },
    robotVacuum: { src: deviceRobotVacuum, alt: "White robot vacuum" },
    /** F4's close crop of the same cut-out (Figma Device: a Crop fill, about 1.18× in). */
    robotVacuumClose: { src: deviceRobotVacuumF4, alt: "White robot vacuum, close up" },
    rollerBlind: { src: roomRollerBlind, alt: "Bedroom window with a grey roller blind partly down" },
    porchCamera: { src: porchLiveView, alt: "Wide-angle camera view of the porch and the wooden front door" },
  } satisfies Record<string, Photo>,
};

// ——— Videos (src/assets/media/CREDITS.md) ——————————————————————————————————————————————————————————————————————
/** A clip and its poster, the frame shown until it plays. The player that shows it names it (aria-label). */
export type Video = { src: string; poster: string };
export const videos = {
  /** A 16:9 Grand Canyon timelapse. */
  canyonLandscape: { src: canyonLandscapeVideo, poster: canyonLandscapePoster },
  /** A 9:16 canyon clip, for a phone feed. */
  canyonPortrait: { src: canyonPortraitVideo, poster: canyonPortraitPoster },
} satisfies Record<string, Video>;

/** A time on the day \`offset\` days from today. */
const eventAt = (offset: number, hour: number, minute = 0) => new Date(TODAY.getFullYear(), TODAY.getMonth(), TODAY.getDate() + offset, hour, minute);
const eventDay = (offset: number) => new Date(TODAY.getFullYear(), TODAY.getMonth(), TODAY.getDate() + offset);
const eventTeam = [people.alex, people.bao, people.chi].map((person) => ({ src: person.photo, alt: person.name }));

/** Đìzai Studio's calendars around Wednesday 30 September 2026 (the Calendar examples).
 *  Team → Brand, Design → Violet, Clients → Blue, People → Teal, Company → Orange, Social → Green, Hiring → Pink. */
export const calendarEvents: CalendarEventData[] = [
  { id: "standup", title: "Daily standup", start: eventAt(0, 9), end: eventAt(0, 9, 30), meta: "Zoom", attendees: eventTeam },
  { id: "q4-planning", title: "Q4 planning", start: eventAt(0, 10, 30), end: eventAt(0, 12), color: "blue", meta: "Room 2 · Lotus", attendees: eventTeam },
  { id: "lunch", title: "Lunch · Linh Tran", start: eventAt(0, 12), end: eventAt(0, 13), color: "green", meta: "Phở Hà" },
  { id: "maya", title: "1:1 Maya Chen", start: eventAt(0, 14), end: eventAt(0, 14, 45), color: "teal", meta: "Google Meet" },
  { id: "critique", title: "Design critique", start: eventAt(0, 16), end: eventAt(0, 17), color: "violet", meta: "Studio floor" },
  { id: "kickoff", title: "Q4 kickoff", start: eventDay(1), allDay: true, meta: "Whole studio", attendees: eventTeam },
  { id: "lotus-call", title: "Client call · Lotus", start: eventAt(1, 13), end: eventAt(1, 14), color: "blue", meta: "Zoom" },
  { id: "demo", title: "Sprint demo", start: eventAt(2, 15), end: eventAt(2, 16), color: "teal", meta: "Room 3 · Bamboo", attendees: eventTeam },
  { id: "planning", title: "Weekly planning", start: eventAt(-2, 9), end: eventAt(-2, 10), meta: "Room 1" },
  { id: "review", title: "Design review", start: eventAt(-1, 11), end: eventAt(-1, 12), color: "violet", meta: "Room 2" },
  { id: "hiring", title: "Hiring panel", start: eventAt(-1, 14), end: eventAt(-1, 15, 30), color: "pink", meta: "Room 4" },
  { id: "portfolio", title: "Portfolio review with the hiring committee", start: eventAt(-1, 14, 30), end: eventAt(-1, 16), color: "orange", meta: "Room 1" },
  { id: "offsite", title: "Studio offsite", start: eventDay(-16), end: eventDay(-14), allDay: true, color: "orange", meta: "Đà Lạt" },
  { id: "retro", title: "Sprint retro", start: eventAt(-7, 16), end: eventAt(-7, 17), color: "teal" },
  { id: "payroll", title: "Payroll run", start: eventAt(-9, 9), end: eventAt(-9, 9, 30), color: "orange" },
  { id: "brand-sync", title: "Brand sync", start: eventAt(-8, 10), end: eventAt(-8, 11), color: "violet" },
  { id: "invoice", title: "Invoice review", start: eventAt(-8, 11), end: eventAt(-8, 11, 30), color: "blue" },
  { id: "1-1-bao", title: "1:1 Bao Nguyen", start: eventAt(-8, 14), end: eventAt(-8, 14, 30), color: "teal" },
  { id: "showcase", title: "Friday showcase", start: eventAt(-8, 16), end: eventAt(-8, 17), color: "green" },
  { id: "quiz", title: "Team quiz night", start: eventAt(-8, 18), end: eventAt(-8, 20), color: "green" },
];

/** Q3 2026 revenue by client, ranked largest first; the five add up to the quarter ($296,800). */
export const clientShares: ChartSlice[] = [
  { id: "lumen", label: "Lumen Bank", value: 89000 },
  { id: "phin", label: "Phin & Co", value: 68300 },
  { id: "mekong", label: "Mekong Freight", value: 53400 },
  { id: "bookfair", label: "Hanoi Book Fair", value: 50500 },
  { id: "other", label: "Other clients", value: 35600 },
];

/** Jan – Sep 2026 by the same clients; adds up to the year's invoiced revenue on the Revenue card ($798,300). */
export const clientSharesYtd: ChartSlice[] = [239400, 183700, 143600, 135800, 95800].map((value, i) => ({ ...clientShares[i], value }));

/** Billable hours per team in September against the hours each team can bill (its capacity). */
export const teamCapacity: ChartPoint[] = [
  { label: "Design", value: 2650, target: 2800 },
  { label: "Engineering", value: 1990, target: 2240 },
  { label: "Delivery", value: 750, target: 960 },
  { label: "Client Services", value: 510, target: 640 },
];

/** Alex's time entries this week so far (Mon Sep 28 – today), newest first: part of September's 164 h. */
export const hoursThisWeek = [
  { id: "w1", note: "Account overview audit", project: "lumen-banking", day: "Today", value: 2 },
  { id: "w2", note: "Transfer sessions debrief", project: "lumen-banking", day: "Yesterday", value: 5 },
  { id: "w3", note: "Metric card guidelines", project: "zen-ds", day: "Yesterday", value: 3 },
  { id: "w4", note: "Usability plan for transfers", project: "lumen-banking", day: "Monday", value: 4 },
  { id: "w5", note: "Design critique", project: "phin-loyalty", day: "Monday", value: 2 },
  { id: "w6", note: "Zen office hours", project: "zen-ds", day: "Monday", value: 2 },
].map((entry) => ({ ...entry, project: projectById(entry.project) }));

/** The people and rooms on the studio's schedule (the Schedule examples). */
export const scheduleResources: ScheduleResourceData[] = [
  { id: "alex", name: "Alex Duong", meta: "Design Lead", avatarSrc: people.alex.photo },
  { id: "maya", name: "Maya Chen", meta: "Product lead" },
  { id: "linh", name: "Linh Tran", meta: "Engineer" },
  { id: "lotus", name: "Room 2 · Lotus", shortName: "Lotus", meta: "8 seats", kind: "room" },
  { id: "bamboo", name: "Room 3 · Bamboo", shortName: "Bamboo", meta: "4 seats", kind: "room" },
];

const slotTimes = ["09:00", "09:30", "10:00", "10:30", "11:00", "13:00", "14:00", "15:00", "16:00"];
// Taken, or already past on today (13:15).
const takenSlots = new Set(["2026-09-30T13:00", "2026-09-30T09:00", "2026-09-30T09:30", "2026-09-30T10:00", "2026-09-30T10:30", "2026-09-30T11:00", "2026-10-02T09:00", "2026-10-02T14:00", "2026-10-05T10:00"]);
/** Review times to book over the next five working days (Sep 30 – Oct 6); taken or past ones are disabled. */
export const bookingSlots: ScheduleSlotData[] = ["2026-09-30", "2026-10-01", "2026-10-02", "2026-10-05", "2026-10-06"]
  .flatMap((day) => slotTimes.map((hour) => \`\${day}T\${hour}\`))
  .map((id) => ({ id, start: id, disabled: takenSlots.has(id) }));

/** The Lotus banking redesign: three phases with their tasks and milestones, Aug 31 – Oct 24, 2026 (the Timeline examples). */
export const roadmapGroups: TimelineGroupData[] = [
  { id: "research", name: "Research", tasks: [
    { id: "interviews", name: "User interviews", start: "2026-08-31", end: "2026-09-12", color: "violet", assignee: { alt: "Chi Tran" } },
    { id: "audit", name: "Competitor audit", start: "2026-09-07", end: "2026-09-19", color: "violet", assignee: { alt: "Bao Nguyen" } },
  ] },
  { id: "design", name: "Design", tasks: [
    { id: "wireframes", name: "Wireframes", start: "2026-09-14", end: "2026-09-26", assignee: { alt: "Alex Duong", src: people.alex.photo } },
    { id: "ui", name: "UI design", start: "2026-09-21", end: "2026-10-10", assignee: { alt: "Alex Duong", src: people.alex.photo } },
    { id: "signoff", name: "Design sign-off", start: "2026-10-09", kind: "milestone" },
  ] },
  { id: "build", name: "Build", tasks: [
    { id: "frontend", name: "Frontend", start: "2026-09-28", end: "2026-10-17", color: "teal", assignee: { alt: "Linh Tran" } },
    { id: "qa", name: "QA & fixes", start: "2026-10-12", end: "2026-10-24", color: "orange", assignee: { alt: "Minh Vo" } },
    { id: "beta", name: "Beta launch", start: "2026-10-23", kind: "milestone" },
  ] },
];

/** What happened on the studio's projects lately, newest first (the Timeline examples). */
export const activityLog: TimelineEntryData[] = [
  { id: "approve", at: "2026-09-30T10:42", actor: "Maya Chen", title: "approved your leave request", description: "Annual leave · Oct 12 – Oct 16", marker: { kind: "avatar", avatarName: "Maya Chen", tone: "positive" } },
  { id: "comment", at: "2026-09-30T09:15", actor: "Linh Tran", title: "commented on Q4 roadmap", attachment: "Can we move the review to Thursday? The client asked for one more day.", marker: { kind: "icon", tone: "accent" } },
  { id: "moved", at: "2026-09-30T08:50", actor: "Alex Duong", title: "moved Public launch to Nov 16", description: "Moved the launch one week after the beta feedback.", marker: { kind: "avatar", avatarName: "Alex Duong", avatarSrc: people.alex.photo } },
  { id: "shared", at: "2026-09-29T17:30", actor: "Zen Studio", title: "shared the design file", description: "Shared with 12 people at Lotus Bank", marker: { kind: "icon", tone: "neutral" } },
  { id: "created", at: "2026-09-29T09:00", actor: "Bao Nguyen", title: "created the project", marker: { kind: "avatar", avatarName: "Bao Nguyen" } },
  { id: "rejected", at: "2026-09-25T14:10", actor: "Finance", title: "rejected the invoice draft", description: "Missing purchase order number", marker: { kind: "icon", tone: "negative" } },
];
`,bt=/(from\s+["'])(?:\.\.\/)+data(["'])/g,xt=/(from\s+["'])(?:\.\.\/)+(?:assets\/media|templates\/hr\/assets)\//g;function St(e){return e.replace(bt,`$1./demo$2`).trimEnd()}var Ct=e=>/from\s+["']\.\/demo["']/.test(e);function wt(e){return`/* Sample data and formatters for the Zen DS examples: Đìzai Studio, a product studio, on Wednesday, Sep 30, 2026,
   10:30 am. Put the photos in ./media/, or replace the data with your own. */
${e.replace(/^\/\*[\s\S]*?\*\/\s*/,``).replace(xt,`$1./media/`).trimEnd()}
`}function Tt(e,t){let n=[],r=e.replace(/import type \{([^}]*)\} from "@zen-ds\/react";/,(e,r)=>{let i=r.split(`,`).map(e=>e.trim()).filter(Boolean),a=i.filter(e=>t.includes(e));return n.push(...i.filter(e=>!t.includes(e))),a.length?`import type { ${a.join(`, `)} } from "@zen-ds/vue";`:``});if(!n.length)return r;let i=RegExp(`\\b(${n.join(`|`)})\\b`);return r.replace(/^(export const \w+): ([^=\n]+?) = /gm,(e,t,n)=>i.test(n)?`${t} = `:e)}var Et=wt(yt),Dt=class{tokens=[];push(e,t){if(!t)return;let n=this.tokens[this.tokens.length-1];n&&n.type===e?n.text+=t:this.tokens.push({type:e,text:t})}};function Ot(e){let t=[[]];for(let n of e)n.text.split(/\r\n|\n|\r/).forEach((e,r)=>{r>0&&t.push([]),e&&t[t.length-1].push({type:n.type,text:e})});return t}function kt(e,t=`tsx`){let n=new Dt;try{return t===`css`?$t(e,n):t===`json`?en(e,n):t===`bash`?tn(e,n):t===`markdown`?jt(e,n):t===`vue`?At(e,n):t===`swift`?an(e,0,n,!1):Zt(e,n,t===`tsx`||t===`html`,t===`html`),Ot(n.tokens)}catch{return Ot([{type:`plain`,text:e}])}}function At(e,t){let n=0;for(let r of e.matchAll(/(<script\b[^>]*>)([\s\S]*?)(?=<\/script>)/g)){let i=r.index??0;Zt(e.slice(n,i+r[1].length),t,!0,!0),Zt(r[2],t,!1,!1),n=i+r[0].length}Zt(e.slice(n),t,!0,!0)}function jt(e,t){let n=!1;for(let r of e.split(/(?<=\n)/)){if(/^\s*```/.test(r)){n=!n,t.push(`comment`,r);continue}if(n){t.push(`string`,r);continue}if(/^#{1,6}\s/.test(r)){t.push(`keyword`,r);continue}for(let e of r.split(/(`[^`\n]*`)/))t.push(e.startsWith("`")&&e.endsWith("`")&&e.length>1?`string`:`plain`,e)}}var Mt=e=>e===` `||e===`	`||e===`
`||e===`\r`||e===`\f`||e===`\v`||e===`\xA0`||e===`﻿`,Nt=/[A-Za-z_$À-￿]/,Pt=/[\w$À-￿]/;function Ft(e,t){for(;t<e.length&&Mt(e[t]);)t+=1;return t}function It(e,t,n){for(;t<e.length&&n.test(e[t]);)t+=1;return t}function Lt(e,t,n,r=!0){let i=e[t],a=t+1;for(;a<e.length;){let t=e[a];if(r&&t===`\\`){a+=2;continue}if(t===i)return a+1;if(!n&&(t===`
`||t===`\r`))return a;a+=1}return e.length}function Rt(e,t){let n=e.indexOf(`*/`,t+2);return n<0?e.length:n+2}function zt(e,t){let n=t;for(;n<e.length&&e[n]!==`
`&&e[n]!==`\r`;)n+=1;return n}var Bt=/0[xX][\da-fA-F_]+n?|0[bB][01_]+n?|0[oO][0-7_]+n?|(?:\d[\d_]*(?:\.[\d_]*)?|\.\d[\d_]*)(?:[eE][+-]?\d[\d_]*)?n?/y;function Vt(e,t){Bt.lastIndex=t;let n=Bt.exec(e);return n&&n[0]?t+n[0].length:t+1}function Ht(e,t){let n=Math.min(e.length,t+64);for(let r=t;r<n;r+=1)if(e[r]!==` `&&e[r]!==`	`)return r;return-1}var Ut=new Set(`abstract.as.async.await.break.case.catch.class.const.continue.debugger.declare.default.delete.do.else.enum.export.extends.finally.for.from.function.if.implements.import.in.instanceof.interface.keyof.let.namespace.new.of.private.protected.public.readonly.return.satisfies.static.super.switch.this.throw.try.typeof.var.void.while.with.yield`.split(`.`)),Wt=new Set([`true`,`false`,`null`,`undefined`,`NaN`,`Infinity`]),Gt=new Set([`string`,`number`,`boolean`,`bigint`,`symbol`,`object`,`unknown`,`any`,`never`]),Kt=`>>>=,...,===,!==,**=,<<=,>>=,>>>,&&=,||=,??=,=>,==,!=,<=,>=,&&,||,??,?.,++,--,+=,-=,*=,/=,%=,&=,|=,^=,**,<<,>>`.split(`,`),qt=new Set("(),)=):)?)[){)&&)||)??)=>)!);)${)+)-)*)%)<)>)==)===)!=)!==)+=)-=)&)|)^)~)...)return".split(`)`)),Jt=new Set([`return`,`yield`,`await`,`case`,`default`,`do`,`else`,`in`,`of`,`new`,`delete`,`void`,`throw`,`typeof`,`instanceof`]),Yt=new Set([`{`,`,`,`(`,`;`]);function Xt(e){return e?e.type===`punct`||e.type===`interp`?qt.has(e.text):e.type===`keyword`&&Jt.has(e.text):!0}function Zt(e,t,n,r=!1){let i=[{kind:`code`,depth:0}],a=()=>i[i.length-1],o=()=>{i.pop(),i.length||i.push({kind:`code`,depth:0})},s=null,c=0,l=e.length;for(;c<l;){let u=a(),d=e[c];if(r&&(u.kind===`code`||u.kind===`children`)&&e.startsWith(`<!--`,c)){let n=e.indexOf(`-->`,c+4),r=n<0?l:n+3;t.push(`comment`,e.slice(c,r)),c=r;continue}if(u.kind===`template`){let n=c;for(;n<l&&e[n]!=="`"&&(e[n]!==`$`||e[n+1]!==`{`);)n+=e[n]===`\\`?2:1;if(n=Math.min(n,l),t.push(`string`,e.slice(c,n)),n>=l)break;e[n]==="`"?(t.push(`string`,"`"),o(),s={type:`string`,text:"`"},c=n+1):(t.push(`interp`,"${"),i.push({kind:`code`,depth:0}),s={type:`interp`,text:"${"},c=n+2);continue}if(u.kind===`children`){if(d===`<`){let n=e[c+1]===`/`;t.push(`punct`,n?`</`:`<`),i.push({kind:`tag`,closing:n,named:!1}),c+=n?2:1}else if(d===`{`)t.push(`punct`,`{`),i.push({kind:`code`,depth:0}),s={type:`punct`,text:`{`},c+=1;else{let n=c;for(;n<l&&e[n]!==`<`&&e[n]!==`{`;)n+=1;t.push(`text`,e.slice(c,n)),c=n}continue}if(u.kind===`tag`){if(Mt(d)){let n=Ft(e,c);t.push(`plain`,e.slice(c,n)),c=n}else if(!u.named){if(u.named=!0,Nt.test(d)){let n=It(e,c,/[\w$.:\-À-￿]/),r=e.slice(c,n);t.push(/^[A-Z]/.test(r)||r.includes(`.`)?`component`:`tag`,r),c=n}}else if(d===`/`&&e[c+1]===`>`)t.push(`punct`,`/>`),o(),s={type:`component`,text:`/>`},c+=2;else if(d===`>`)t.push(`punct`,`>`),o(),u.closing?(a().kind===`children`&&o(),s={type:`component`,text:`>`}):i.push({kind:`children`}),c+=1;else if(d===`{`)t.push(`punct`,`{`),i.push({kind:`code`,depth:0}),s={type:`punct`,text:`{`},c+=1;else if(d===`"`||d===`'`){let n=Lt(e,c,!0,!1);t.push(`string`,e.slice(c,n)),c=n}else if(d===`/`&&(e[c+1]===`*`||e[c+1]===`/`)){let n=e[c+1]===`*`?Rt(e,c):zt(e,c);t.push(`comment`,e.slice(c,n)),c=n}else if(Nt.test(d)){let n=It(e,c,/[\w$:\-À-￿]/);t.push(`attr`,e.slice(c,n)),c=n}else d===`;`?(o(),t.push(`punct`,d),s={type:`punct`,text:d},c+=1):(t.push(`punct`,d),c+=1);continue}if(Mt(d)){let n=Ft(e,c);t.push(`plain`,e.slice(c,n)),c=n;continue}if(d===`/`&&e[c+1]===`/`){let n=zt(e,c);t.push(`comment`,e.slice(c,n)),c=n;continue}if(d===`/`&&e[c+1]===`*`){let n=Rt(e,c);t.push(`comment`,e.slice(c,n)),c=n;continue}if(d===`"`||d===`'`){let n=Lt(e,c,!1);t.push(`string`,e.slice(c,n)),s={type:`string`,text:d},c=n;continue}if(d==="`"){t.push(`string`,"`"),i.push({kind:`template`}),c+=1;continue}if(/\d/.test(d)||d===`.`&&/\d/.test(e[c+1]??``)){let n=Vt(e,c);t.push(`number`,e.slice(c,n)),s={type:`number`,text:`0`},c=n;continue}if(Nt.test(d)){let n=It(e,c,Pt),r=e.slice(c,n),i=Ht(e,n),a=i<0?``:e[i],o=s?.type===`punct`&&(s.text===`.`||s.text===`?.`),l=(a===`:`||a===`?`&&e[i+1]===`:`)&&(s===null||s.type===`punct`&&Yt.has(s.text)),u;u=o?a===`(`?`function`:`plain`:l?`property`:Ut.has(r)?`keyword`:Wt.has(r)?`literal`:Gt.has(r)?`type`:a===`(`?`function`:/^[A-Z][A-Z0-9_]+$/.test(r)?`literal`:/^[A-Z]/.test(r)?`type`:r===`type`&&(s===null||s.type===`punct`&&(s.text===`;`||s.text===`}`)||s?.text===`export`||s?.text===`declare`)?`keyword`:`plain`,t.push(u,r),s={type:u,text:r},c=n;continue}if(d===`<`&&n&&Xt(s)){let n=It(e,c+1,/[\w$.:\-À-￿]/),r=e[n]??``;if(e[c+1]===`>`||n>c+1&&Nt.test(e[c+1])&&(Mt(r)||r===`>`||r===`/`||r===`{`)){t.push(`punct`,`<`),i.push({kind:`tag`,closing:!1,named:!1}),c+=1;continue}}if(d===`/`&&Xt(s)){let n=c+1,r=!1;for(;n<l&&e[n]!==`
`&&e[n]!==`\r`;){if(e[n]===`\\`){n+=2;continue}if(e[n]===`[`)r=!0;else if(e[n]===`]`)r=!1;else if(e[n]===`/`&&!r)break;n+=1}if(n<l&&e[n]===`/`){n=It(e,n+1,/[a-z]/),t.push(`regex`,e.slice(c,n)),s={type:`regex`,text:`/`},c=n;continue}}if(d===`{`){u.kind===`code`&&(u.depth+=1),t.push(`punct`,d),s={type:`punct`,text:d},c+=1;continue}if(d===`}`){if(u.kind===`code`&&u.depth===0&&i.length>1){o();let e=a();t.push(e.kind===`template`?`interp`:`punct`,d),s={type:`punct`,text:`}`}}else u.kind===`code`&&(u.depth=Math.max(0,u.depth-1)),t.push(`punct`,d),s={type:`punct`,text:d};c+=1;continue}let f=Kt.find(t=>e.startsWith(t,c))??d;t.push(/[\wÀ-￿]/.test(f)?`plain`:`punct`,f),s={type:`punct`,text:f},c+=f.length}}function Qt(e,t){for(let n=t;n<e.length;n+=1){let t=e[n];if(t===`"`||t===`'`){n=Lt(e,n,!1)-1;continue}if(t===`/`&&e[n+1]===`*`){n=Rt(e,n)-1;continue}if(t===`{`)return!0;if(t===`;`||t===`}`)return!1}return!1}function $t(e,t){let n=0,r=0,i=`start`,a=e.length;for(;n<a;){let o=e[n];if(Mt(o)){let r=Ft(e,n);t.push(`plain`,e.slice(n,r)),n=r;continue}if(o===`/`&&e[n+1]===`*`){let r=Rt(e,n);t.push(`comment`,e.slice(n,r)),n=r;continue}if(o===`{`||o===`}`||o===`;`){r=o===`{`?r+1:o===`}`?Math.max(0,r-1):r,t.push(`punct`,o),i=`start`,n+=1;continue}if(i===`start`&&(i=o===`@`?`atrule`:r===0||Qt(e,n)?`selector`:`property`),o===`"`||o===`'`){let r=Lt(e,n,!1);t.push(`string`,e.slice(n,r)),n=r;continue}if(i===`selector`){if(o===`,`)t.push(`punct`,o),n+=1;else{let r=n;for(;r<a&&!Mt(e[r])&&e[r]!==`{`&&e[r]!==`,`&&(e[r]!==`/`||e[r+1]!==`*`);)r+=1;t.push(/^[>+~]$/.test(e.slice(n,r))?`punct`:`selector`,e.slice(n,Math.max(r,n+1))),n=Math.max(r,n+1)}continue}if(i===`property`){if(o===`:`)t.push(`punct`,o),i=`value`,n+=1;else{let r=Math.max(It(e,n,/[-\w]/),n+1);t.push(`property`,e.slice(n,r)),n=r}continue}if(o===`@`){let r=It(e,n+1,/[-\w]/);t.push(`keyword`,e.slice(n,r)),n=r}else if(o===`!`){let r=It(e,n+1,/[a-z]/i);t.push(`keyword`,e.slice(n,r)),n=r}else if(o===`#`){let r=It(e,n+1,/[\da-fA-F]/);t.push(`number`,e.slice(n,r)),n=r}else if(/\d/.test(o)||(o===`.`||o===`-`||o===`+`)&&/\d/.test(e[n+1]??``)){let r=It(e,n+1,/[\d.]/);r=It(e,r,/[a-zA-Z%]/),t.push(`number`,e.slice(n,r)),n=r}else if(o===`-`&&e[n+1]===`-`){let r=It(e,n,/[-\w]/);t.push(`variable`,e.slice(n,r)),n=r}else if(/[-\w]/.test(o)){let r=It(e,n,/[-\w]/);t.push(e[r]===`(`?`function`:`value`,e.slice(n,r)),n=r}else t.push(`punct`,o),n+=1}}function en(e,t){let n=0,r=e.length;for(;n<r;){let r=e[n];if(Mt(r)){let r=Ft(e,n);t.push(`plain`,e.slice(n,r)),n=r}else if(r===`"`){let r=Lt(e,n,!1);t.push(e[Ft(e,r)]===`:`?`property`:`string`,e.slice(n,r)),n=r}else if(r===`-`||/\d/.test(r)){let r=Math.max(It(e,n+1,/[\d.eE+-]/),n+1);t.push(`number`,e.slice(n,r)),n=r}else if(/[a-z]/.test(r)){let r=It(e,n,/[a-z]/),i=e.slice(n,r);t.push(i===`true`||i===`false`||i===`null`?`literal`:`plain`,i),n=r}else if(r===`/`&&(e[n+1]===`/`||e[n+1]===`*`)){let r=e[n+1]===`*`?Rt(e,n):zt(e,n);t.push(`comment`,e.slice(n,r)),n=r}else t.push(`punct`,r),n+=1}}function tn(e,t){let n=0,r=!0,i=e.length;for(;n<i;){let a=e[n];if(a===`
`||a===`\r`)t.push(`plain`,a),r=e[n-1]!==`\\`||r,n+=1;else if(Mt(a)){let r=It(e,n,/[ \t]/);t.push(`plain`,e.slice(n,Math.max(r,n+1))),n=Math.max(r,n+1)}else if(a===`#`&&(n===0||Mt(e[n-1]))){let r=zt(e,n);t.push(`comment`,e.slice(n,r)),n=r}else if(a===`"`||a===`'`){let i=Lt(e,n,!0,a===`"`);t.push(`string`,e.slice(n,i)),r=!1,n=i}else if(a===`$`){let a=e[n+1]===`{`?Math.min(i,e.indexOf(`}`,n)+1||i):Math.max(It(e,n+1,/[\w@#?*!$-]/),n+1);t.push(`variable`,e.slice(n,a)),r=!1,n=a}else if(/[|&;()<>\\]/.test(a)){let i=It(e,n,/[|&;()<>]/),o=e.slice(n,Math.max(i,n+1));t.push(`punct`,o),a!==`\\`&&a!==`<`&&a!==`>`&&(r=!0),n=Math.max(i,n+1)}else{let a=n;for(;a<i&&!Mt(e[a])&&!/[|&;()<>"'$\\]/.test(e[a]);)a+=1;a=Math.max(a,n+1);let o=e.slice(n,a);r&&/^[A-Za-z_]\w*=/.test(o)?t.push(`variable`,o):r?(t.push(`function`,o),r=!1):t.push(o.startsWith(`-`)?`attr`:`plain`,o),n=a}}}var nn=new Set(`as associatedtype break case catch class continue default defer do else enum extension fallthrough fileprivate final for func guard if import in init inout internal is lazy let mutating open operator override private protocol public repeat rethrows return self Self some static struct subscript super switch throw throws try typealias var weak where while any async await`.split(` `)),rn=new Set([`true`,`false`,`nil`]);function an(e,t,n,r){let i=t,a=0,o=``;for(;i<e.length;){let t=e[i];if(Mt(t)){let t=Ft(e,i);n.push(`plain`,e.slice(i,t)),i=t;continue}if(t===`/`&&e[i+1]===`/`){let t=zt(e,i);n.push(`comment`,e.slice(i,t)),i=t;continue}if(t===`/`&&e[i+1]===`*`){let t=Rt(e,i);n.push(`comment`,e.slice(i,t)),i=t;continue}if(t===`"`){i=on(e,i,n),o=`"`;continue}if(/\d/.test(t)){let t=Vt(e,i);n.push(`number`,e.slice(i,t)),i=t,o=`0`;continue}if(t===`@`||t===`#`){let r=It(e,i+1,Pt);n.push(`keyword`,e.slice(i,r)),i=r,o=t;continue}if(Nt.test(t)||t==="`"){let r=t==="`"?Math.max(e.indexOf("`",i+1),i)+1:It(e,i,Pt),a=e.slice(i,r),s=e[r],c=s===`(`||s===` `&&e[r+1]===`{`,l=o===`.`&&e[i-1]===`.`;!l&&rn.has(a)?n.push(`literal`,a):!l&&nn.has(a)&&s!==`:`?n.push(`keyword`,a):s===`:`&&(o===`(`||o===`,`)?n.push(`attr`,a):a.startsWith(`$`)?n.push(`variable`,a):/^[A-Z]/.test(a)?n.push(c&&a.startsWith(`Zen`)?`component`:`type`,a):l?n.push(c?`function`:`property`,a):n.push(s===`(`?`function`:`plain`,a),i=r,o=a;continue}if(t===`(`&&(a+=1),t===`)`){if(r&&a===0)return n.push(`interp`,t),i+1;--a}n.push(`punct`,t),o=t,i+=1}return i}function on(e,t,n){let r=t+1,i=t;for(;r<e.length&&e[r]!==`"`&&e[r]!==`
`;){if(e[r]!==`\\`){r+=1;continue}if(e[r+1]!==`(`){r+=2;continue}n.push(`string`,e.slice(i,r)),n.push(`interp`,`\\(`),r=an(e,r+2,n,!0),i=r}let a=Math.min(e[r]===`"`?r+1:r,e.length);return n.push(`string`,e.slice(i,a)),a}var sn=`zen-studio:code-wrap`,cn=`zen-studio:source-wrap`;function ln(){try{return(window.localStorage.getItem(sn)??window.localStorage.getItem(cn))!==`off`}catch{return!0}}var un=typeof window>`u`||ln(),dn=new Set,fn=new Set;function pn(e){e!==un&&(fn.forEach(e=>e()),un=e,dn.forEach(e=>e()))}function mn(e){e.key===sn&&e.newValue&&pn(e.newValue!==`off`)}function hn(e){return dn.size||window.addEventListener(`storage`,mn),dn.add(e),()=>{dn.delete(e),dn.size||window.removeEventListener(`storage`,mn)}}function gn(e){pn(e);try{window.localStorage.setItem(sn,e?`on`:`off`)}catch{}}function _n(){return(0,J.useSyncExternalStore)(hn,()=>un,()=>!0)}function vn(e){return fn.add(e),()=>{fn.delete(e)}}var yn=400,bn=24,xn=1500,Sn=300,Cn=500,wn=8,Tn=e=>e.reduce((e,t)=>e+t.text.length+1*(t.text.split(`	`).length-1),0),En={tsx:`React · TSX`,ts:`TypeScript`,css:`CSS`,json:`JSON`,bash:`Shell`,html:`HTML`,markdown:`Markdown`,vue:`Vue · SFC`,swift:`SwiftUI`};function Dn({language:e}){return(0,Y.jsx)(Ve,{className:`studio-code__language`,size:`xs`,theme:`neutral`,background:`subtle`,leadingIcon:!1,children:En[e]})}function On(e){let t=document.createElement(`span`);t.className=`studio-code__probe`,t.textContent=`0`.repeat(20),e.appendChild(t);let n=t.getBoundingClientRect().width/20;return t.remove(),n||8}function kn(e){return e.map((e,t)=>e.type===`plain`?e.text:(0,Y.jsx)(`span`,{className:`studio-code__t--${e.type}`,children:e.text},t))}function An({code:e,language:t=`tsx`,startLine:n=1,highlight:r=null,changes:i=null,scrollToLine:a=null,title:o,languageControl:s,notice:c,actions:u,maxHeight:d,wrap:p,onWrapChange:m,toolbar:h=!0,label:g,className:_}){let v=_n(),[ee,te]=(0,J.useState)({prop:p,value:p??!1});ee.prop!==p&&te({prop:p,value:p??!1});let y=p===void 0?v:ee.value,ne=(0,J.useMemo)(()=>kt(e,t),[e,t]),re=r?.from??null,b=r?.to??null,x=n+ne.length-1,S=(0,J.useMemo)(()=>{let e=new Set(i?.added??[]),r=new Map;for(let e of i?.removed??[]){let t=Math.min(Math.max(e.after,n-1),x);r.set(t,[...r.get(t)??[],e.lines])}let a=[],o=e=>{r.get(e)?.forEach((n,r)=>{kt(n.join(`
`),t).forEach((t,n)=>a.push({kind:`removed`,key:`r${e}.${r}.${n}`,tokens:t}))})};return o(n-1),ne.forEach((t,r)=>{let i=n+r,s=re!==null&&b!==null&&i>=re&&i<=b;a.push({kind:`line`,key:`l${i}`,line:i,tokens:t,added:e.has(i),highlighted:s}),o(i)}),a},[ne,i,re,b,n,x,t]),C=(0,J.useMemo)(()=>S.reduce((e,t)=>Math.max(e,Tn(t.tokens)),0),[S]),w=String(Math.max(x,1)).length,T=(0,J.useRef)(null),E=(0,J.useRef)(null),[D,ie]=(0,J.useState)({rowHeight:16,padTop:0}),[O,k]=(0,J.useState)({top:0,height:0}),ae=(0,J.useRef)(0);(0,J.useLayoutEffect)(()=>{let e=T.current,t=E.current;if(!e||!t)return;let n=e.clientWidth,r=()=>{let r=Number.parseFloat(getComputedStyle(e).lineHeight)||16,i=Number.parseFloat(getComputedStyle(t).paddingTop)||0;ie(e=>e.rowHeight===r&&e.padTop===i?e:{rowHeight:r,padTop:i}),e.clientWidth!==n&&(n=e.clientWidth,he.current=null),k({top:e.scrollTop,height:e.clientHeight})};r();let i=new ResizeObserver(r);return i.observe(e),()=>{i.disconnect(),cancelAnimationFrame(ae.current)}},[]);let oe=!y&&S.length>yn,[A,j]=(0,J.useState)(!1),M=e=>{let t=e.currentTarget;j(t.scrollLeft>0),oe&&(cancelAnimationFrame(ae.current),ae.current=requestAnimationFrame(()=>k({top:t.scrollTop,height:t.clientHeight})))},se=e=>e===null?-1:S.findIndex(t=>t.kind===`line`&&t.line===e),[ce,le]=(0,J.useState)({line:null,forScroll:null}),N=ce.forScroll===a&&ce.line!==null?ce.line:a??re??ce.line,ue=y&&S.length>xn,de=Math.max(0,se(N)),[P,F]=(0,J.useState)({key:``,before:0,after:0}),I=`${ue}:${de}`,fe=P.key===I?P:{key:I,before:0,after:0},pe=0,L=S.length;if(oe){let{rowHeight:e,padTop:t}=D;pe=Math.max(0,Math.floor((O.top-t)/e)-bn),L=Math.min(S.length,Math.ceil((O.top+Math.max(O.height,1)-t)/e)+bn)}else ue&&(pe=Math.max(0,de-Sn-fe.before),L=Math.min(S.length,de+Sn+fe.after));let me=(e,t)=>{let n=Number.parseFloat(getComputedStyle(e).lineHeight)||D.rowHeight,r=E.current?Number.parseFloat(getComputedStyle(E.current).paddingTop)||0:D.padTop;if(!y){let e=se(t);return e<0?null:{top:r+e*n,rowHeight:n,padTop:r}}let i=e.querySelector(`[data-line="${t}"]`);return i?{top:i.offsetTop,rowHeight:n,padTop:r}:null},R=(0,J.useRef)(null),z=(e,t)=>{if(y){R.current=null;return}let n=e.querySelector(`.studio-code__text`);if(!n){R.current={line:t};return}R.current=null;let r=0,i=S[se(t)];if(i?.kind===`line`){let t=i.tokens.map(e=>e.text).join(``),a=/^[ \t]*/.exec(t)?.[0]??``,o=a.length+1*(a.split(`	`).length-1),s=On(e),c=e.clientWidth-n.offsetLeft;(o+Math.min(wn,Tn(i.tokens)-o))*s>c&&(r=Math.round(o*s))}e.scrollLeft=r,j(e.scrollLeft>0)},he=(0,J.useRef)(null);(0,J.useLayoutEffect)(()=>{let e=T.current;if(a==null||!e||!S.length||he.current===a)return;let t=me(e,a);if(!t)return;he.current=a,z(e,a);let{top:n,rowHeight:r}=t;n>=e.scrollTop+r&&n+r*2<=e.scrollTop+e.clientHeight||(e.scrollTop=Math.max(0,n-e.clientHeight/3),k({top:e.scrollTop,height:e.clientHeight}))});let ge=(0,J.useRef)(null),B=e=>{if(!y){let t=Math.max(0,Math.floor((e.scrollTop-D.padTop)/D.rowHeight));for(let e=t;e<S.length;e+=1){let t=S[e];if(t.kind===`line`)return t.line}return null}for(let t of e.querySelectorAll(`.studio-code__row[data-line]`))if(t.offsetTop+t.offsetHeight>e.scrollTop)return Number(t.dataset.line);return null},V=()=>{let e=T.current,t=e?B(e):null;ge.current=t,y||le({line:t,forScroll:a})},H=(0,J.useRef)(V);(0,J.useEffect)(()=>{H.current=V}),(0,J.useEffect)(()=>p===void 0?vn(()=>H.current()):void 0,[p]);let _e=()=>{p===void 0?gn(!y):(V(),te({prop:p,value:!y})),m?.(!y)};(0,J.useLayoutEffect)(()=>{let e=T.current,t=ge.current;if(ge.current=null,!e||t===null)return;let n=me(e,t);n&&(e.scrollTop=Math.max(0,n.top-n.padTop),z(e,a),k({top:e.scrollTop,height:e.clientHeight}))},[y]),(0,J.useLayoutEffect)(()=>{let e=T.current;R.current&&e&&z(e,R.current.line)});let[ve,be]=(0,J.useState)(!1),xe=(0,J.useRef)(0);(0,J.useEffect)(()=>()=>window.clearTimeout(xe.current),[]);let Se=async()=>{let t=re!==null&&b!==null?e.split(/\r\n|\n|\r/).slice(re-n,b-n+1).join(`
`):e;try{await navigator.clipboard.writeText(t),be(!0),window.clearTimeout(xe.current),xe.current=window.setTimeout(()=>be(!1),1500)}catch{}},Ce=re!==null&&b!==null?re===b?`Copy line ${re}`:`Copy lines ${re}–${b}`:`Copy code`,U=S.slice(pe,L),W={maxHeight:d,"--studio-code-digits":w,"--studio-code-columns":C};return(0,Y.jsxs)(`div`,{className:[`studio-code`,y&&`studio-code--wrap`,!y&&A&&`studio-code--scrolled-x`,_].filter(Boolean).join(` `),"data-theme":`dark`,style:W,children:[(0,Y.jsxs)(`div`,{className:`studio-code__header`,children:[o?(0,Y.jsx)(`div`,{className:`studio-code__title ${Qe[`Caption/Medium`]}`,children:o}):null,s??(0,Y.jsx)(Dn,{language:t}),(0,Y.jsxs)(`div`,{className:`studio-code__actions`,children:[u,h&&!c?(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(l,{size:`xs`,level:y?`secondary`:`tertiary`,icon:`icon-corner-down-left-line`,"aria-label":`Wrap lines`,"aria-pressed":y,onClick:_e}),(0,Y.jsx)(l,{size:`xs`,icon:ve?`icon-check-line`:`icon-copy-line`,"aria-label":ve?`Copied`:Ce,onClick:Se})]}):null]}),(0,Y.jsx)(ye,{role:`status`,children:ve?`Copied to the clipboard`:``})]}),c?(0,Y.jsx)(`div`,{className:`studio-code__notice ${Qe[`Body/Small/Regular`]}`,children:c}):(0,Y.jsx)(`div`,{ref:T,className:`studio-code__scroller ${Qe[`Body/Code/Regular`]}`,tabIndex:0,role:`region`,"aria-label":g??(typeof o==`string`?o:`${En[t]} code`),onScroll:M,children:(0,Y.jsxs)(`div`,{ref:E,className:`studio-code__rows`,children:[ue&&pe>0?(0,Y.jsx)(`div`,{className:`studio-code__more`,children:(0,Y.jsx)(f,{size:`sm`,level:`tertiary`,onClick:()=>F({...fe,before:fe.before+Cn}),children:`Show ${Math.min(Cn,pe)} earlier lines`})}):null,oe&&pe>0?(0,Y.jsx)(`div`,{className:`studio-code__spacer`,style:{height:pe*D.rowHeight},"aria-hidden":`true`}):null,U.map(e=>(0,Y.jsxs)(`div`,{className:[`studio-code__row`,e.kind===`removed`&&`studio-code__row--removed`,e.kind===`line`&&e.added&&`studio-code__row--added`,e.kind===`line`&&e.highlighted&&`studio-code__row--highlight`].filter(Boolean).join(` `),"data-line":e.kind===`line`?e.line:void 0,children:[(0,Y.jsx)(`span`,{className:`studio-code__num`,"aria-hidden":`true`,children:e.kind===`line`?e.line:``}),(0,Y.jsx)(`span`,{className:`studio-code__mark`,"aria-hidden":`true`,children:e.kind===`removed`?`−`:e.added?`+`:``}),(0,Y.jsx)(`span`,{className:`studio-code__text`,children:kn(e.tokens)})]},e.key)),oe&&L<S.length?(0,Y.jsx)(`div`,{className:`studio-code__spacer`,style:{height:(S.length-L)*D.rowHeight},"aria-hidden":`true`}):null,ue&&L<S.length?(0,Y.jsx)(`div`,{className:`studio-code__more`,children:(0,Y.jsx)(f,{size:`sm`,level:`tertiary`,onClick:()=>F({...fe,after:fe.after+Cn}),children:`Show ${Math.min(Cn,S.length-L)} later lines`})}):null]})})]})}var jn={$comment:`Generated by tools/code-languages/manifest.mjs (npm run guidelines:build). The Code view's status per component: ready · markup (static markup only, behaviour needs JavaScript) · not-yet. HTML: tools/code-languages/html.json lists what is ready or not-yet, the rest is markup. A port: platforms/<language>/code-language.json.`,languages:[`react`,`html`,`vue`,`swift`,`flutter`,`svelte`],components:JSON.parse(`{"Accordion":{"slug":"accordion","react":"ready","html":"markup","vue":"ready","swift":"ready","flutter":"not-yet","svelte":"not-yet"},"ActionBar":{"slug":"action-bar","react":"ready","html":"markup","vue":"ready","swift":"ready","flutter":"not-yet","svelte":"not-yet"},"AiChatBlock":{"slug":"ai-chat","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"AiChatBubble":{"slug":"ai-chat","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"AiChatField":{"slug":"ai-chat","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"AiChatThread":{"slug":"ai-chat","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"AiVoiceConversation":{"slug":"voice","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"AlertBanner":{"slug":"alert-banner","react":"ready","html":"ready","vue":"ready","swift":"ready","flutter":"not-yet","svelte":"not-yet"},"AppShell":{"slug":"app-shell","react":"ready","html":"markup","vue":"ready","swift":"ready","flutter":"not-yet","svelte":"not-yet"},"AppShellAccount":{"slug":"app-shell","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"AppShellAction":{"slug":"app-shell","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"AppShellHeader":{"slug":"app-shell","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"AppShellPane":{"slug":"app-shell","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"AreaChart":{"slug":"chart","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"AutocompleteField":{"slug":"input","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"Avatar":{"slug":"avatar","react":"ready","html":"ready","vue":"ready","swift":"ready","flutter":"not-yet","svelte":"not-yet"},"AvatarStack":{"slug":"avatar","react":"ready","html":"ready","vue":"ready","swift":"ready","flutter":"not-yet","svelte":"not-yet"},"AvatarStatus":{"slug":"avatar","react":"ready","html":"markup","vue":"ready","swift":"ready","flutter":"not-yet","svelte":"not-yet"},"Badge":{"slug":"badge","react":"ready","html":"ready","vue":"ready","swift":"ready","flutter":"not-yet","svelte":"not-yet"},"BadgeCounter":{"slug":"badge","react":"ready","html":"ready","vue":"ready","swift":"ready","flutter":"not-yet","svelte":"not-yet"},"BadgeStatus":{"slug":"badge","react":"ready","html":"markup","vue":"ready","swift":"ready","flutter":"not-yet","svelte":"not-yet"},"BarChart":{"slug":"chart","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"BarList":{"slug":"chart","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"BottomNavigation":{"slug":"bottom-navigation","react":"ready","html":"markup","vue":"ready","swift":"ready","flutter":"not-yet","svelte":"not-yet"},"BottomSheet":{"slug":"bottom-sheet","react":"ready","html":"markup","vue":"ready","swift":"ready","flutter":"not-yet","svelte":"not-yet"},"Box":{"slug":"layout","react":"ready","html":"ready","vue":"ready","swift":"ready","flutter":"not-yet","svelte":"not-yet"},"BreadcrumbItem":{"slug":"breadcrumbs","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"Breadcrumbs":{"slug":"breadcrumbs","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"BulletChart":{"slug":"chart","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"Button":{"slug":"button","react":"ready","html":"ready","vue":"ready","swift":"ready","flutter":"not-yet","svelte":"not-yet"},"CalendarAgenda":{"slug":"calendar","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"CalendarAgendaItem":{"slug":"calendar","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"CalendarDate":{"slug":"calendar","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"CalendarDayCell":{"slug":"calendar","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"CalendarDayTile":{"slug":"calendar","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"CalendarEvent":{"slug":"calendar","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"CalendarEventBlock":{"slug":"calendar","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"CalendarMonth":{"slug":"calendar","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"CalendarNowLine":{"slug":"calendar","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"CalendarTimeGrid":{"slug":"calendar","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"CalendarToolbar":{"slug":"calendar","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"CalendarWeekStrip":{"slug":"calendar","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"Card":{"slug":"card","react":"ready","html":"markup","vue":"ready","swift":"ready","flutter":"not-yet","svelte":"not-yet"},"ChartCard":{"slug":"chart","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"ChatAvatarGroup":{"slug":"chat","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"ChatBubble":{"slug":"chat","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"ChatCall":{"slug":"chat","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"ChatComposer":{"slug":"chat","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"ChatComposerReply":{"slug":"chat","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"ChatConversationItem":{"slug":"chat","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"ChatDateDivider":{"slug":"chat","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"ChatEmojiPicker":{"slug":"chat","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"ChatFile":{"slug":"chat","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"ChatMessage":{"slug":"chat","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"ChatPhotos":{"slug":"chat","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"ChatReactionPicker":{"slug":"chat","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"ChatReactions":{"slug":"chat","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"ChatReactorsPanel":{"slug":"chat","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"ChatReadList":{"slug":"chat","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"ChatReplyQuote":{"slug":"chat","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"ChatThread":{"slug":"chat","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"ChatVoice":{"slug":"chat","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"Checkbox":{"slug":"checkbox","react":"ready","html":"markup","vue":"ready","swift":"ready","flutter":"not-yet","svelte":"not-yet"},"CheckboxMarkIndicator":{"slug":"checkbox","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"Chip":{"slug":"chip","react":"ready","html":"markup","vue":"ready","swift":"ready","flutter":"not-yet","svelte":"not-yet"},"ChipGroup":{"slug":"chip","react":"ready","html":"markup","vue":"ready","swift":"ready","flutter":"not-yet","svelte":"not-yet"},"ColorField":{"slug":"input","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"ColorPicker":{"slug":"color-picker","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"ColorSelector":{"slug":"color-selector","react":"ready","html":"ready","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"ColorSwatch":{"slug":"color-picker","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"ComboChart":{"slug":"chart","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"Container":{"slug":"layout","react":"ready","html":"markup","vue":"ready","swift":"ready","flutter":"not-yet","svelte":"not-yet"},"ControlBarSelectItem":{"slug":"input","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"CurvePreview":{"slug":"curve-preview","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"DashboardHeader":{"slug":"dashboard-header","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"DateField":{"slug":"input","react":"ready","html":"markup","vue":"ready","swift":"ready","flutter":"not-yet","svelte":"not-yet"},"DatePicker":{"slug":"date-picker","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"DatePickerAction":{"slug":"date-picker","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"DatePickerHeader":{"slug":"date-picker","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"DatePickerItem":{"slug":"date-picker","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"DatePickerMonthYear":{"slug":"date-picker","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"DatePickerSheet":{"slug":"date-picker","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"DatePickerTimePicker":{"slug":"date-picker","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"DescriptionItem":{"slug":"description-list","react":"ready","html":"markup","vue":"ready","swift":"ready","flutter":"not-yet","svelte":"not-yet"},"DescriptionList":{"slug":"description-list","react":"ready","html":"markup","vue":"ready","swift":"ready","flutter":"not-yet","svelte":"not-yet"},"Dialog":{"slug":"dialog","react":"ready","html":"markup","vue":"ready","swift":"ready","flutter":"not-yet","svelte":"not-yet"},"Divider":{"slug":"divider","react":"ready","html":"ready","vue":"ready","swift":"ready","flutter":"not-yet","svelte":"not-yet"},"DockIcon":{"slug":"dock-icon","react":"ready","html":"ready","vue":"ready","swift":"ready","flutter":"not-yet","svelte":"not-yet"},"DonutChart":{"slug":"chart","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"EmptyState":{"slug":"empty-state","react":"ready","html":"ready","vue":"ready","swift":"ready","flutter":"not-yet","svelte":"not-yet"},"EmptyStateIllustration":{"slug":"empty-state","react":"ready","html":"markup","vue":"ready","swift":"ready","flutter":"not-yet","svelte":"not-yet"},"FileIcon":{"slug":"file-icon","react":"ready","html":"markup","vue":"ready","swift":"ready","flutter":"not-yet","svelte":"not-yet"},"FileUpload":{"slug":"uploader","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"Flag":{"slug":"flag","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"Form":{"slug":"form","react":"ready","html":"markup","vue":"ready","swift":"ready","flutter":"not-yet","svelte":"not-yet"},"FormActions":{"slug":"form","react":"ready","html":"markup","vue":"ready","swift":"ready","flutter":"not-yet","svelte":"not-yet"},"FormField":{"slug":"form","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"FormFieldset":{"slug":"form","react":"ready","html":"markup","vue":"ready","swift":"ready","flutter":"not-yet","svelte":"not-yet"},"FunnelChart":{"slug":"chart","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"GaugeChart":{"slug":"chart","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"Grid":{"slug":"layout","react":"ready","html":"markup","vue":"ready","swift":"ready","flutter":"not-yet","svelte":"not-yet"},"GroupedBarChart":{"slug":"chart","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"Heading":{"slug":"text","react":"ready","html":"markup","vue":"ready","swift":"ready","flutter":"not-yet","svelte":"not-yet"},"HeadingField":{"slug":"input","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"HeatmapChart":{"slug":"chart","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"Icon":{"slug":"icon","react":"ready","html":"ready","vue":"ready","swift":"ready","flutter":"not-yet","svelte":"not-yet"},"IconButton":{"slug":"button","react":"ready","html":"ready","vue":"ready","swift":"ready","flutter":"not-yet","svelte":"not-yet"},"Image":{"slug":"image","react":"ready","html":"markup","vue":"ready","swift":"ready","flutter":"not-yet","svelte":"not-yet"},"InlineMessage":{"slug":"inline-message","react":"ready","html":"ready","vue":"ready","swift":"ready","flutter":"not-yet","svelte":"not-yet"},"InputConditionItem":{"slug":"input","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"InputConditions":{"slug":"input","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"InputContent":{"slug":"input","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"InputField":{"slug":"input","react":"ready","html":"markup","vue":"ready","swift":"ready","flutter":"not-yet","svelte":"not-yet"},"InputHelpText":{"slug":"input","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"InputLabel":{"slug":"input","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"InputLeadingTrailing":{"slug":"input","react":"ready","html":"markup","vue":"ready","swift":"ready","flutter":"not-yet","svelte":"not-yet"},"Kanban":{"slug":"kanban","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"KanbanCard":{"slug":"kanban","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"KanbanColumn":{"slug":"kanban","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"LineChart":{"slug":"chart","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"Link":{"slug":"link","react":"ready","html":"ready","vue":"ready","swift":"ready","flutter":"not-yet","svelte":"not-yet"},"List":{"slug":"list-item","react":"ready","html":"ready","vue":"ready","swift":"ready","flutter":"not-yet","svelte":"not-yet"},"ListBox":{"slug":"list-item","react":"ready","html":"ready","vue":"ready","swift":"ready","flutter":"not-yet","svelte":"not-yet"},"ListItem":{"slug":"list-item","react":"ready","html":"ready","vue":"ready","swift":"ready","flutter":"not-yet","svelte":"not-yet"},"Menu":{"slug":"menu","react":"ready","html":"markup","vue":"ready","swift":"ready","flutter":"not-yet","svelte":"not-yet"},"MenuGroup":{"slug":"menu","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"MenuItem":{"slug":"menu","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"MenuSeparator":{"slug":"menu","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"Metric":{"slug":"metric","react":"ready","html":"markup","vue":"ready","swift":"ready","flutter":"not-yet","svelte":"not-yet"},"MetricCard":{"slug":"metric","react":"ready","html":"ready","vue":"ready","swift":"ready","flutter":"not-yet","svelte":"not-yet"},"MetricTrend":{"slug":"metric","react":"ready","html":"markup","vue":"ready","swift":"ready","flutter":"not-yet","svelte":"not-yet"},"ModalActions":{"slug":"dialog","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"ModalForm":{"slug":"dialog","react":"ready","html":"markup","vue":"ready","swift":"ready","flutter":"not-yet","svelte":"not-yet"},"NpsScale":{"slug":"rating","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"NumberField":{"slug":"input","react":"ready","html":"markup","vue":"ready","swift":"ready","flutter":"not-yet","svelte":"not-yet"},"OpinionScale":{"slug":"rating","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"PageHeader":{"slug":"page-header","react":"ready","html":"ready","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"Pagination":{"slug":"pagination","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"PaginationItem":{"slug":"pagination","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"Popover":{"slug":"popover","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"PopoverBunkAction":{"slug":"popover","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"PopoverBunkActionDivider":{"slug":"popover","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"PopoverBunkActionGroup":{"slug":"popover","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"PopoverItem":{"slug":"popover","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"PopoverManualAddNew":{"slug":"popover","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"PopoverSearch":{"slug":"popover","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"ProgressBar":{"slug":"progress","react":"ready","html":"ready","vue":"ready","swift":"ready","flutter":"not-yet","svelte":"not-yet"},"ProgressCircle":{"slug":"progress","react":"ready","html":"markup","vue":"ready","swift":"ready","flutter":"not-yet","svelte":"not-yet"},"PropertyDate":{"slug":"input","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"PropertyField":{"slug":"input","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"PropertyPeople":{"slug":"input","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"PropertySelect":{"slug":"input","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"PropertyStatus":{"slug":"input","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"PropertyTags":{"slug":"input","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"PropertyText":{"slug":"input","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"RadialChart":{"slug":"chart","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"RadioButton":{"slug":"radio-button","react":"ready","html":"markup","vue":"ready","swift":"ready","flutter":"not-yet","svelte":"not-yet"},"Rating":{"slug":"rating","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"RatingDisplay":{"slug":"rating","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"RichTextEditorBar":{"slug":"input","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"RichTextField":{"slug":"input","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"ScheduleDayPlanner":{"slug":"schedule","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"ScheduleEventCard":{"slug":"schedule","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"ScheduleHourLabel":{"slug":"schedule","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"ScheduleItinerary":{"slug":"schedule","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"ScheduleItineraryItem":{"slug":"schedule","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"ScheduleResource":{"slug":"schedule","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"ScheduleResourceGrid":{"slug":"schedule","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"ScheduleSlot":{"slug":"schedule","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"ScheduleSlotPicker":{"slug":"schedule","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"Search":{"slug":"search","react":"ready","html":"markup","vue":"ready","swift":"ready","flutter":"not-yet","svelte":"not-yet"},"Segmented":{"slug":"segmented","react":"ready","html":"markup","vue":"ready","swift":"ready","flutter":"not-yet","svelte":"not-yet"},"SegmentedItem":{"slug":"segmented","react":"ready","html":"markup","vue":"ready","swift":"ready","flutter":"not-yet","svelte":"not-yet"},"SelectField":{"slug":"input","react":"ready","html":"markup","vue":"ready","swift":"ready","flutter":"not-yet","svelte":"not-yet"},"Shape":{"slug":"shape","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"SheetCode":{"slug":"sheet-table","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"SheetKey":{"slug":"sheet-table","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"SheetKeys":{"slug":"sheet-table","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"SheetTable":{"slug":"sheet-table","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"Sidebar":{"slug":"sidebar","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"SidebarMenuItem":{"slug":"sidebar","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"SidebarMenuSection":{"slug":"sidebar","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"SidebarSubHeader":{"slug":"sidebar","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"SidebarSubMenu":{"slug":"sidebar","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"SidePanel":{"slug":"side-panel","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"SkeletonHeading":{"slug":"skeleton","react":"ready","html":"markup","vue":"ready","swift":"ready","flutter":"not-yet","svelte":"not-yet"},"SkeletonShape":{"slug":"skeleton","react":"ready","html":"markup","vue":"ready","swift":"ready","flutter":"not-yet","svelte":"not-yet"},"SkeletonText":{"slug":"skeleton","react":"ready","html":"ready","vue":"ready","swift":"ready","flutter":"not-yet","svelte":"not-yet"},"Slider":{"slug":"slider","react":"ready","html":"markup","vue":"ready","swift":"ready","flutter":"not-yet","svelte":"not-yet"},"SliderField":{"slug":"slider-field","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"Stack":{"slug":"layout","react":"ready","html":"ready","vue":"ready","swift":"ready","flutter":"not-yet","svelte":"not-yet"},"StackBarChart":{"slug":"chart","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"Stepper":{"slug":"stepper","react":"ready","html":"ready","vue":"ready","swift":"ready","flutter":"not-yet","svelte":"not-yet"},"StepperItem":{"slug":"stepper","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"TabItem":{"slug":"tabs","react":"ready","html":"markup","vue":"ready","swift":"ready","flutter":"not-yet","svelte":"not-yet"},"Table":{"slug":"table","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"TableActions":{"slug":"table","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"TableBadges":{"slug":"table","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"TableMedia":{"slug":"table","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"TableTags":{"slug":"table","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"TableText":{"slug":"table","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"TableTrend":{"slug":"table","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"TabPanel":{"slug":"tabs","react":"ready","html":"markup","vue":"ready","swift":"ready","flutter":"not-yet","svelte":"not-yet"},"Tabs":{"slug":"tabs","react":"ready","html":"markup","vue":"ready","swift":"ready","flutter":"not-yet","svelte":"not-yet"},"Tag":{"slug":"tag","react":"ready","html":"markup","vue":"ready","swift":"ready","flutter":"not-yet","svelte":"not-yet"},"Text":{"slug":"text","react":"ready","html":"ready","vue":"ready","swift":"ready","flutter":"not-yet","svelte":"not-yet"},"TextAreaField":{"slug":"input","react":"ready","html":"markup","vue":"ready","swift":"ready","flutter":"not-yet","svelte":"not-yet"},"TextRun":{"slug":"text","react":"ready","html":"markup","vue":"ready","swift":"ready","flutter":"not-yet","svelte":"not-yet"},"Thumbnail":{"slug":"image","react":"ready","html":"markup","vue":"ready","swift":"ready","flutter":"not-yet","svelte":"not-yet"},"TimelineActivity":{"slug":"timeline","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"TimelineGantt":{"slug":"timeline","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"TimelineGanttBar":{"slug":"timeline","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"TimelineGanttLabel":{"slug":"timeline","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"TimelineItem":{"slug":"timeline","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"TimelineMarker":{"slug":"timeline","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"TimelineMilestone":{"slug":"timeline","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"TimelineMilestones":{"slug":"timeline","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"Toast":{"slug":"toast","react":"ready","html":"markup","vue":"ready","swift":"ready","flutter":"not-yet","svelte":"not-yet"},"ToastProvider":{"slug":"toast","react":"ready","html":"markup","vue":"ready","swift":"ready","flutter":"not-yet","svelte":"not-yet"},"ToastStack":{"slug":"toast","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"Toggle":{"slug":"toggle","react":"ready","html":"markup","vue":"ready","swift":"ready","flutter":"not-yet","svelte":"not-yet"},"ToggleButton":{"slug":"toggle","react":"ready","html":"markup","vue":"ready","swift":"ready","flutter":"not-yet","svelte":"not-yet"},"ToggleListItem":{"slug":"list-item","react":"ready","html":"markup","vue":"ready","swift":"ready","flutter":"not-yet","svelte":"not-yet"},"Tooltip":{"slug":"tooltip","react":"ready","html":"markup","vue":"ready","swift":"ready","flutter":"not-yet","svelte":"not-yet"},"TooltipSurface":{"slug":"tooltip","react":"ready","html":"markup","vue":"ready","swift":"ready","flutter":"not-yet","svelte":"not-yet"},"TopNavigation":{"slug":"top-navigation","react":"ready","html":"markup","vue":"ready","swift":"ready","flutter":"not-yet","svelte":"not-yet"},"TopNavigationActionButton":{"slug":"top-navigation","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"UploaderFileItem":{"slug":"uploader","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"VisuallyHidden":{"slug":"visually-hidden","react":"ready","html":"ready","vue":"ready","swift":"ready","flutter":"not-yet","svelte":"not-yet"},"VoiceRecorder":{"slug":"voice","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"ZenPortalProvider":{"slug":"provider","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"},"ZenProvider":{"slug":"provider","react":"ready","html":"markup","vue":"ready","swift":"not-yet","flutter":"not-yet","svelte":"not-yet"}}`)},Mn=[{id:`react`,label:`React`,name:`React 19 · TSX`,install:`npm install @zen-ds/react`},{id:`html`,label:`HTML`,name:`HTML + CSS`,install:`@zen-ds/react/styles.css on any page`},{id:`vue`,label:`Vue`,name:`Vue 3`,install:`npm install @zen-ds/vue`},{id:`swift`,label:`Swift`,name:`SwiftUI`,install:`The ZenUI Swift package, iOS 16 and later (platforms/swift; not released yet)`},{id:`flutter`,label:`Flutter`,name:`Flutter`,install:`A Dart package (tokens today: platforms/flutter)`},{id:`svelte`,label:`Svelte`,name:`Svelte 5`,install:`A Svelte package (planned)`}],Nn=e=>Mn.some(t=>t.id===e),Pn=e=>Mn.find(t=>t.id===e)??Mn[0],Fn=new Set([`react`,`html`,`vue`,`swift`]),In=Object.fromEntries(Object.entries(jn.components).map(([e,t])=>[e,Object.fromEntries(Object.entries(t).map(([e,t])=>[e,e===`slug`||Fn.has(e)?t:`not-yet`]))])),Ln=Object.entries(In).map(([e,t])=>({name:e,...t})),Rn={useToast:`ToastProvider`,useFormState:`Form`,useVoiceLevels:`VoiceRecorder`,useZen:`ZenProvider`,useExclusivePopover:`Popover`,useAnchoredPosition:`Popover`,useIconTooltip:`Tooltip`};function zn(e,{hooks:t=!1}={}){let n=new Set;for(let r of e.matchAll(/<([A-Z][A-Za-z0-9]*)|\b(use[A-Z]\w*)\(/g)){let e=r[1]??(t?Rn[r[2]]:void 0);e&&In[e]&&n.add(e)}return[...n]}var Bn=e=>/\bon[A-Z]\w*=\{|\buse[A-Z]\w*\(/.test(e);function Vn(e,t){if(t===`react`)return{status:`ready`,missing:[]};let n=zn(e,{hooks:t!==`html`});if(!n.length)return{status:`not-yet`,missing:[]};let r=n.filter(e=>In[e][t]===`not-yet`);return r.length?{status:`not-yet`,missing:r}:{status:n.some(e=>In[e][t]===`markup`)||t===`html`&&Bn(e)?`markup`:`ready`,missing:[]}}function Hn(e){let t={ready:0,markup:0,total:Ln.length};for(let n of Ln)n[e]===`ready`?t.ready+=1:n[e]===`markup`&&(t.markup+=1);return t}function Un(e,t=3){return e.length<=1?e.join(``):e.length>t?`${e.slice(0,t).join(`, `)} and ${e.length-t} more`:`${e.slice(0,-1).join(`, `)} and ${e[e.length-1]}`}var Wn=`data-snippet-unwrap`,Gn=(0,J.createContext)(null),Kn=()=>(0,J.useContext)(Gn),qn={BottomSheet:{label:`BottomSheet`,surface:`zen-bottom-sheet`},Dialog:{label:`Dialog`,surface:`zen-dialog`},ModalForm:{label:`ModalForm`,surface:`zen-modal-form`},SidePanel:{label:`SidePanel`,surface:`zen-side-panel`},Toast:{label:`Toast`,surface:`zen-toast`},ToastProvider:{label:`Toast`,surface:`zen-toast`},ToastStack:{label:`Toast`,surface:`zen-toast`}},Jn=`.zen-dialog-overlay, .zen-side-panel-overlay, .zen-bottom-sheet-overlay`,Yn=`.zen-toast-layer > .zen-toast-stack`,Xn=`.official-portal-root, .zen-provider__portal`;function Zn(e,t){let n=e.flatMap(e=>{let n=qn[e];return n&&!RegExp(`class="${n.surface}[ "]`).test(t)?[n.label]:[]});return[...new Set(n)]}function Qn(e){let t=e.closest(`[data-zen-overlay-root]`),n;for(let t=e.parentElement;t&&!n;t=t.parentElement)n=[...t.children].find(e=>e.matches(Xn));return[...new Set([t,n])].filter(e=>!!e)}function $n(e){let t=Object.keys(e).find(e=>e.startsWith(`__reactFiber$`)),n=t?e[t].return:null;for(;n&&!(n.stateNode instanceof Element);)n=n.return;return n?.stateNode??null}function er(e,t){let n=$n(e);if(e.matches(Yn)&&n?.contains(t))return!0;for(;n&&!t.contains(n);)n=$n(n);return!!n}var tr=e=>e.matches(Yn)?e.querySelector(`.zen-toast-stack__item[data-state="open"]`)!==null:e.getAttribute(`data-state`)===`open`,nr=e=>e.matches(Jn)&&!!e.parentElement?.hasAttribute(`data-snippet-unwrap`);function rr(e){let t=[...e.querySelectorAll(Jn)].filter(nr),n=Qn(e).flatMap(e=>[...e.querySelectorAll(`${Jn}, ${Yn}`)]).filter(t=>!e.contains(t)&&er(t,e));return[...new Set([...t,...n])].filter(tr)}var ir=/^data-(zen-src|zen-name|studio-.*|audit-.*|toc-label|snippet-skip|snippet-unwrap)$/,ar=e=>e.startsWith(`zen-`),or=/:r[0-9a-z]+:|«r[0-9a-z]+»|_r_[0-9a-z]+_/,sr=new Set([`aria-labelledby`,`aria-describedby`,`aria-controls`,`aria-owns`,`aria-activedescendant`,`aria-details`,`aria-errormessage`,`aria-flowto`,`for`,`list`,`form`,`headers`,`popovertarget`]),cr=`http://www.w3.org/2000/svg`,lr=new Set([`area`,`base`,`br`,`col`,`embed`,`hr`,`img`,`input`,`link`,`meta`,`source`,`track`,`wbr`]),ur=[`data-theme`,`data-brand`,`data-component-theme`,`data-density`,`data-radius`,`data-emphasis`,`data-contrast`,`data-breakpoint`,`data-typography`],dr=`/node_modules/@zen-ds/react/dist/styles.css`,fr=`/node_modules/@zen-ds/react/dist/reset.css`,pr=e=>e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/ /g,`&nbsp;`),mr=e=>e.replace(/&/g,`&amp;`).replace(/"/g,`&quot;`).replace(/ /g,`&nbsp;`),hr=e=>e instanceof Element&&(e.hasAttribute(`data-snippet-skip`)||e.localName===`template`&&e.hasAttribute(`data-zen-overlay-anchor`)||e.getAttribute(`data-state`)===`closing`);function gr(e){return[...e].flatMap(e=>!(e.nodeType===Node.TEXT_NODE||e instanceof Element)||hr(e)||e instanceof Element&&nr(e)?[]:e instanceof Element&&e.hasAttribute(`data-snippet-unwrap`)?gr(e.childNodes):[e])}var _r=e=>gr(e.childNodes);function vr(e){if(e.namespaceURI===cr)return e.localName===`text`||e.localName===`tspan`;let t=getComputedStyle(e).display;return/flex|grid/.test(t)?!1:t===`contents`||e.localName===`pre`||e.localName===`textarea`||_r(e).some(e=>e.nodeType===Node.TEXT_NODE?!!e.textContent?.trim():!/^(block|flex|grid|table|list-item|none)$/.test(getComputedStyle(e).display))}var yr=new Set([`data-contained`,`data-inline`]);function br(e,t){let n=[...e.classList].find(e=>e.startsWith(`zen-`)),r=n?n.slice(4).replace(/__/g,`-`).replace(/--.*$/,``):e.localName,i=r;for(let e=2;t.used.has(i);e+=1)i=`${r}-${e}`;return t.used.add(i),i}var xr=(e,t)=>e.split(/\s+/).map(e=>t.ids.get(e)??e).join(` `);function Sr(e,t){let n=[];for(let r of e.getAttributeNames()){if(ir.test(r)||yr.has(r)&&t.surfaces.has(e)||e instanceof HTMLInputElement&&(r===`checked`||r===`value`))continue;let i=e.getAttribute(r)??``;if(r===`class`){if(i=i.split(/\s+/).filter(ar).join(` `),!i)continue}else r===`id`||sr.has(r)?i=xr(i,t):r===`href`&&i.startsWith(`#`)&&(i=`#${xr(i.slice(1),t)}`);n.push(i===``&&r!==`value`&&r!==`alt`?r:`${r}="${mr(i)}"`)}return e instanceof HTMLInputElement&&(e.type===`checkbox`||e.type===`radio`?e.checked&&n.push(`checked`):e.type!==`file`&&e.type!==`password`&&e.value&&n.push(`value="${mr(e.value)}"`)),e instanceof HTMLOptionElement&&e.selected&&!e.hasAttribute(`selected`)&&n.push(`selected`),n.length?` ${n.join(` `)}`:``}function Cr(e,t){if(e.nodeType===Node.TEXT_NODE)return pr(e.textContent??``);if(!(e instanceof Element)||hr(e))return``;let n=e.localName,r=`<${n}${Sr(e,t)}`;if(lr.has(n))return`${r}>`;if(e instanceof HTMLTextAreaElement)return`${r}>${pr(e.value)}</${n}>`;let i=_r(e).map(e=>Cr(e,t)).join(``);return!i&&e.namespaceURI===cr?`${r} />`:`${r}>${i}</${n}>`}function wr(e,t,n){let r=`  `.repeat(t);if(e.nodeType===Node.TEXT_NODE){let t=e.textContent?.trim();return t?[`${r}${pr(t)}`]:[]}if(!(e instanceof Element)||hr(e))return[];let i=_r(e);if(lr.has(e.localName)||!i.length||e instanceof HTMLTextAreaElement||vr(e))return[`${r}${Cr(e,n)}`];let a=e.localName,o=`<${a}${Sr(e,n)}>`,s=i.flatMap(e=>wr(e,t+1,n));return s.length===1&&r.length+o.length+s[0].trim().length+a.length<110?[`${r}${o}${s[0].trim()}</${a}>`]:[`${r}${o}`,...s,`${r}</${a}>`]}var Tr=e=>[e,...e.querySelectorAll(`[id]`)];function Er(e,{surfaces:t=[],taken:n=[]}={}){let r={ids:new Map,used:new Set(n),surfaces:new Set(t)},i=[...e,...t].flatMap(Tr);for(let e of i){let t=e.getAttribute(`id`);t&&!or.test(t)&&r.used.add(t)}for(let e of i){let t=e.getAttribute(`id`);t&&or.test(t)&&!r.ids.has(t)&&r.ids.set(t,br(e,r))}return r}var Dr=e=>gr(e).filter(e=>e instanceof Element),Or=(e,t)=>e.flatMap(e=>wr(e,0,t)).join(`
`);function kr(e,t){let n=e.parentElement?.matches(`.zen-toast-layer`)?e.parentElement:null;return(n?[`<div${Sr(n,t)}>`,...wr(e,1,t),`</div>`]:wr(e,0,t)).join(`
`)}function Ar(e,t=null){let n=Dr(e.children),r=rr(e),i=Er(n,{surfaces:r,taken:r.length?[]:t?.ids}),a=Or(n,i);if(!r.length)return{inPlace:a,open:t};let o=r.flatMap(Tr).flatMap(e=>e.getAttribute(`id`)??[]).map(e=>i.ids.get(e)??e);return{inPlace:a,open:{markup:r.map(e=>kr(e,i)).join(`
`),ids:o}}}function jr(e){let t=[...e.querySelectorAll(`[${Wn}]`)].reverse();return ur.flatMap(n=>{let r=t.find(e=>e.hasAttribute(n))?.getAttribute(n)??e.closest(`[${n}]`)?.getAttribute(n);return r?[[n,r]]:[]})}function Mr(e,{markupOnly:t,components:n=[],read:r=Ar(e)}){let i=jr(e).map(([e,t])=>`${e}="${t}"`).join(` `),{inPlace:a,open:o}=r,s=Zn(n,`${a}\n${o?.markup??``}`),[c,l,u,d]=s.length>1?[`are`,`they have`,`them`,`their`]:[`is`,`it has`,`it`,`its`];return[`<!-- Once per page: the Zen styles (and the optional page reset) in <head> -->`,`<link rel="stylesheet" href="${dr}">`,`<link rel="stylesheet" href="${fr}">`,...i?[`<!-- The modes (ZenProvider in React) on <html>: ${i} -->`]:[],...t?[`<!-- Markup only: opening, closing, typing and keyboard need JavaScript (use React). -->`]:[],...s.length?[`<!-- ${Un(s)} ${c} not open, so ${l} no markup yet. Open ${u} in the preview to add ${d} markup here. -->`]:[],...a?[``,a]:[],...o?[``,`<!-- The open overlay: keep it last in <body>, and out of the page while it is closed. -->`,o.markup]:[]].join(`
`)}var Nr=`zen-docs:code-language`,Pr=`code`;function Fr(){try{let e=new URLSearchParams(window.location.search).get(Pr);if(Nn(e))return e;let t=window.localStorage.getItem(Nr);return Nn(t)?t:`react`}catch{return`react`}}var Ir=typeof window>`u`?`react`:Fr(),Lr=new Set;function Rr(e){e!==Ir&&(Ir=e,Lr.forEach(e=>e()))}function zr(e){e.key===Nr&&Nn(e.newValue)&&Rr(e.newValue)}function Br(e){return Lr.size||window.addEventListener(`storage`,zr),Lr.add(e),()=>{Lr.delete(e),Lr.size||window.removeEventListener(`storage`,zr)}}function Vr(e){Rr(e);try{window.localStorage.setItem(Nr,e)}catch{}let t=new URL(window.location.href);e===`react`?t.searchParams.delete(Pr):t.searchParams.set(Pr,e);let n=`${t.pathname}${t.search}${t.hash}`;n!==`${window.location.pathname}${window.location.search}${window.location.hash}`&&window.history.replaceState(window.history.state,``,n)}function Hr(){return(0,J.useSyncExternalStore)(Br,()=>Ir,()=>`react`)}var Ur={ready:void 0,markup:`Markup only`,"not-yet":`Not yet`};function Wr(e,t,n){let[r,i]=(0,J.useState)(void 0);return(0,J.useLayoutEffect)(()=>{if(!e)return;let r=0,a=null,o=null,s=zn(n,{hooks:!0}),c=e=>{let n=Ar(e,o);o=n.open,i(Mr(e,{markupOnly:t,components:s,read:n}))},l=t=>{let n=e();if(!n){t>0?r=requestAnimationFrame(()=>l(t-1)):i(null);return}c(n),a=new MutationObserver(()=>{cancelAnimationFrame(r),r=requestAnimationFrame(()=>c(n))});for(let e of[n,...Qn(n)])a.observe(e,{subtree:!0,childList:!0,attributes:!0,characterData:!0})};return l(10),()=>{a?.disconnect(),cancelAnimationFrame(r)}},[e,t,n]),e?r:void 0}var Gr={exports:vt.exports,components:vt.components,entries:vt.entries};function Kr(e,n){let[r,i]=(0,J.useState)(void 0);return(0,J.useEffect)(()=>{if(!n)return;let r=!0;return Promise.all([et(()=>import(`./lib-9RiSORth.js`).then(e=>t(e.default,1)),__vite__mapDeps([0,1,2])),et(()=>import(`./vue-DoPawpbD.js`),__vite__mapDeps([3,4]))]).then(([{parse:t},{emitVue:n}])=>{r&&i({code:e,emit:n(t,e,Gr)})}),()=>{r=!1}},[e,n]),n&&r?.code===e?r.emit:void 0}function qr(e,n){let[r,i]=(0,J.useState)(void 0);return(0,J.useEffect)(()=>{if(!n)return;let r=!0;return Promise.all([et(()=>import(`./lib-9RiSORth.js`).then(e=>t(e.default,1)),__vite__mapDeps([0,1,2])),et(()=>import(`./swift-D1PY51hN.js`),__vite__mapDeps([5,6,4]))]).then(([{parse:t},{emitSwift:n,swiftDemo:a}])=>{let o=Ct(e)?a(t,Et):null;r&&i({code:e,emit:n(t,e,o?.exports??null),demo:o?.code??null})}),()=>{r=!1}},[e,n]),n&&r?.code===e?r:void 0}function Jr(){let e=new URL(window.location.href);return e.searchParams.set(`page`,`installation`),e.searchParams.delete(`collection`),e.hash=`languages`,`${e.pathname}${e.search}${e.hash}`}function Yr(e,t){if(e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();let n=new URL(e.currentTarget.href);window.history.pushState(null,``,`${n.pathname}${n.search}${n.hash}`),window.dispatchEvent(new PopStateEvent(`popstate`)),t&&requestAnimationFrame(()=>requestAnimationFrame(()=>{let e=document.getElementById(n.hash.slice(1));e&&(e.scrollIntoView({block:`start`}),e.setAttribute(`tabindex`,`-1`),e.focus({preventScroll:!0}))}))}function Xr({file:e,name:t}){let[n,r]=(0,J.useState)(!1),i=(0,J.useRef)(0);return(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(f,{level:`tertiary`,size:`xs`,startIcon:(0,Y.jsx)(Re,{name:n?`icon-check-line`:`icon-copy-line`,decorative:!0}),"aria-label":n?`Copied ${t}`:`Copy ${t}, the sample data this example ${t===`demo.ts`?`imports`:`uses`}`,onClick:async()=>{try{await navigator.clipboard.writeText(e),r(!0),window.clearTimeout(i.current),i.current=window.setTimeout(()=>r(!1),1500)}catch{}},children:t}),(0,Y.jsx)(ye,{role:`status`,children:n?`${t} copied to the clipboard`:``})]})}function Zr({code:e,maxHeight:t,specimen:n}){let r=ut(),i=Kn(),a=n??i,o=Hr(),s=a?Vn(e,`html`):{status:`not-yet`,missing:[]},c=Wr(o===`html`&&s.status!==`not-yet`?a:null,s.status===`markup`,e),l=Mn.map(t=>({language:t,...t.id===`html`?c===null?{status:`not-yet`,missing:[]}:s:Vn(e,t.id)})),u=l.find(e=>e.language.id===o)??l[0],d=Kr(e,o===`vue`&&u.status!==`not-yet`),f=qr(e,o===`swift`&&u.status!==`not-yet`),p=u.status===`not-yet`?null:(t=>t===`react`?{code:e,highlight:`tsx`}:t===`html`&&c?{code:c,highlight:`html`}:t===`vue`&&d?.ok?{code:d.code,highlight:`vue`}:t===`swift`&&f?.emit.ok?{code:f.emit.code,highlight:`swift`}:null)(o),m=Ct(e)?o===`react`?Et:o===`vue`?Tt(Et,vt.types):o===`swift`?f?.demo??null:null:null,h=(0,Y.jsx)(ee,{"aria-label":`Code language`,className:`platform-snippet__language`,size:`sm`,popoverWidth:`hug`,value:o,onValueChange:e=>{Nn(e)&&Vr(e)},options:l.map(({language:e,status:t})=>({value:e.id,label:e.label,meta:Ur[t]}))});if(p)return(0,Y.jsx)(An,{code:p.code,language:p.highlight,languageControl:h,maxHeight:t,actions:m?(0,Y.jsx)(Xr,{file:m,name:o===`swift`?`Demo.swift`:`demo.ts`}):void 0},`code`);if(o===`html`&&u.status!==`not-yet`&&c===void 0)return(0,Y.jsx)(An,{code:``,language:`html`,languageControl:h,maxHeight:t,toolbar:!1},`code`);if(o===`vue`&&u.status!==`not-yet`&&d===void 0)return(0,Y.jsx)(An,{code:``,language:`vue`,languageControl:h,maxHeight:t,toolbar:!1},`code`);if(o===`swift`&&u.status!==`not-yet`&&f===void 0)return(0,Y.jsx)(An,{code:``,language:`swift`,languageControl:h,maxHeight:t,toolbar:!1},`code`);let{label:g}=Pn(o),_=l.filter(e=>e.status!==`not-yet`&&!(e.language.id===`vue`&&d&&!d.ok)&&!(e.language.id===`swift`&&f&&!f.emit.ok)).map(e=>e.language.label),v=o===`vue`&&d&&!d.ok?d.reason:o===`swift`&&f&&!f.emit.ok?f.emit.reason:null,te=(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(`p`,{children:v?`${g} can't show this snippet yet: ${v}.`:u.missing.length?`${g} isn't available for ${Un(u.missing)} yet.`:`${g} isn't available for this snippet yet.`}),(0,Y.jsxs)(`p`,{children:[`${Un(_)} ${_.length===1?`is`:`are`} available. `,(0,Y.jsx)(b,{href:Jr(),onClick:e=>Yr(e,!r),children:`See language status`})]})]});return(0,Y.jsx)(An,{code:``,languageControl:h,notice:te,maxHeight:t},`notice`)}function Qr({code:e}){let t=ut(),n=_t();return t&&n?n.active&&n.codeSlot?(0,rt.createPortal)(t.renderCode(e),n.codeSlot):null:t?(0,Y.jsx)(Y.Fragment,{children:t.renderCode(e)}):(0,Y.jsx)($r,{code:e})}function $r({code:e}){return(0,Y.jsx)(`section`,{className:`platform-code`,"aria-label":`Code preview`,children:(0,Y.jsx)(Zr,{code:e})})}function ei({children:e,className:t=``}){let n=ut(),r=(0,J.useId)(),i=ht(r)&&!!n,a=(0,J.useMemo)(()=>n?{id:r,active:i,controlsSlot:n.controlsSlot,codeSlot:n.codeSlot}:null,[n,r,i]),o=(0,J.useRef)(null),s=(0,J.useCallback)(()=>o.current?.querySelector(`.platform-example-row`)??null,[]),c=(0,Y.jsx)(`div`,{ref:o,className:`platform-component-preview ${t}`.trim(),"data-studio-panel":a?r:void 0,"data-studio-active":i?`true`:void 0,children:(0,Y.jsx)(Gn,{value:s,children:e})});return a?(0,Y.jsx)(gt,{value:a,children:c}):c}function ti({className:e,children:t,...n}){let r=_t(),i=(0,Y.jsx)(`div`,{...n,className:[`platform-playground-controls`,e].filter(Boolean).join(` `),children:t});return r?r.active&&r.controlsSlot?(0,rt.createPortal)(i,r.controlsSlot):null:i}function ni({label:e,value:t,options:n,onChange:r,multiple:a=!1}){let[o,s]=(0,J.useState)(!1),c=Array.isArray(t)?t:t?[t]:[],l=c.length>0,u=n.find(e=>e.id===c[0])?.label,d=a?e:u??e;return a?(0,Y.jsxs)(`div`,{className:`platform-property-row`,"data-kind":`select`,children:[(0,Y.jsx)(`span`,{className:`platform-property-row__label`,children:e}),(0,Y.jsx)(`span`,{className:`platform-property-row__chip`,children:(0,Y.jsx)(i,{variant:`advanced`,size:`small`,selectionMode:`multiple`,selectionCount:c.length,select:l,dropdown:!0,popoverOpen:o,onPopoverOpenChange:s,popoverMultiple:!0,popoverItems:n.map(e=>({...e,selected:c.includes(e.id)})),onPopoverSelect:e=>r(c.includes(e.id)?c.filter(t=>t!==e.id):[...c,e.id]),onClearSelection:l?()=>{s(!1),r([])}:void 0,children:d})})]}):(0,Y.jsxs)(`div`,{className:`platform-property-row`,"data-kind":`select`,children:[(0,Y.jsx)(`span`,{className:`platform-property-row__label`,children:e}),(0,Y.jsx)(ee,{"aria-label":e,className:`platform-property-row__control`,size:`small`,value:c[0]??n[0]?.id??``,onChange:e=>r(e.target.value),options:n.map(e=>({value:e.id,label:e.label}))})]})}function ri({label:e,selected:t,onChange:n}){return(0,Y.jsxs)(`div`,{className:`platform-property-row`,"data-kind":`boolean`,children:[(0,Y.jsx)(`span`,{className:`platform-property-row__label`,children:e}),(0,Y.jsx)(ve,{"aria-label":e,checked:t,onCheckedChange:n,size:`medium`})]})}function ii({name:e,className:t}){return(0,Y.jsx)(`div`,{className:[`platform-slot`,Qe[`Body/Small/Medium`],t].filter(Boolean).join(` `),children:e})}var ai={iphone:{label:`iPhone 15`,width:390,height:844,top:50,bottom:28,island:!0,radius:55,pointsPerInch:460/3},"iphone-max":{label:`iPhone 15 Pro Max`,width:430,height:932,top:50,bottom:28,island:!0,radius:55,pointsPerInch:460/3},ipad:{label:`iPad Air`,width:820,height:1180,top:24,bottom:20,island:!1,radius:18,pointsPerInch:132}},oi=e=>Math.min(1,127/ai[e].pointsPerInch),si=()=>(0,Y.jsx)(`svg`,{width:`20`,height:`13`,viewBox:`0 0 20 13`,"aria-hidden":`true`,children:(0,Y.jsx)(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,fill:`currentColor`,d:`M19.2 1.14623C19.2 0.513183 18.7224 0 18.1333 0H17.0667C16.4776 0 16 0.513183 16 1.14623V11.0802C16 11.7132 16.4776 12.2264 17.0667 12.2264H18.1333C18.7224 12.2264 19.2 11.7132 19.2 11.0802V1.14623ZM11.7659 2.44528H12.8326C13.4217 2.44528 13.8992 2.97078 13.8992 3.61902V11.0527C13.8992 11.7009 13.4217 12.2264 12.8326 12.2264H11.7659C11.1768 12.2264 10.6992 11.7009 10.6992 11.0527V3.61902C10.6992 2.97078 11.1768 2.44528 11.7659 2.44528ZM7.43411 5.09433H6.36745C5.77834 5.09433 5.30078 5.62652 5.30078 6.28301V11.0377C5.30078 11.6942 5.77834 12.2264 6.36745 12.2264H7.43411C8.02322 12.2264 8.50078 11.6942 8.50078 11.0377V6.28301C8.50078 5.62652 8.02322 5.09433 7.43411 5.09433ZM2.13333 7.53962H1.06667C0.477563 7.53962 0 8.06421 0 8.71132V11.0547C0 11.7018 0.477563 12.2264 1.06667 12.2264H2.13333C2.72244 12.2264 3.2 11.7018 3.2 11.0547V8.71132C3.2 8.06421 2.72244 7.53962 2.13333 7.53962Z`})}),ci=()=>(0,Y.jsx)(`svg`,{width:`18`,height:`13`,viewBox:`0 0 18 13`,"aria-hidden":`true`,children:(0,Y.jsx)(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,fill:`currentColor`,d:`M8.5713 2.46628C11.0584 2.46639 13.4504 3.38847 15.2529 5.04195C15.3887 5.1696 15.6056 5.16799 15.7393 5.03834L17.0368 3.77487C17.1045 3.70911 17.1422 3.62004 17.1417 3.52735C17.1411 3.43467 17.1023 3.34603 17.0338 3.28104C12.3028 -1.09368 4.83907 -1.09368 0.108056 3.28104C0.039524 3.34598 0.000639766 3.4346 7.82398e-06 3.52728C-0.000624118 3.61996 0.0370483 3.70906 0.104689 3.77487L1.40255 5.03834C1.53615 5.16819 1.75327 5.1698 1.88893 5.04195C3.69167 3.38836 6.08395 2.46628 8.5713 2.46628ZM8.56795 6.68656C9.92527 6.68647 11.2341 7.19821 12.2403 8.12234C12.3763 8.2535 12.5907 8.25065 12.7234 8.11593L14.0106 6.79663C14.0784 6.72742 14.1161 6.63355 14.1151 6.536C14.1141 6.43844 14.0746 6.34536 14.0054 6.27757C10.9416 3.38672 6.19688 3.38672 3.13305 6.27757C3.06384 6.34536 3.02435 6.43849 3.02345 6.53607C3.02254 6.63366 3.06028 6.72752 3.12822 6.79663L4.41513 8.11593C4.54778 8.25065 4.76215 8.2535 4.89823 8.12234C5.90368 7.19882 7.21152 6.68713 8.56795 6.68656ZM11.0924 9.48011C11.0943 9.58546 11.0572 9.68703 10.9899 9.76084L8.81327 12.2156C8.74946 12.2877 8.66247 12.3283 8.5717 12.3283C8.48093 12.3283 8.39394 12.2877 8.33013 12.2156L6.1531 9.76084C6.08585 9.68697 6.04886 9.58537 6.05085 9.48002C6.05284 9.37467 6.09365 9.27491 6.16364 9.20429C7.55374 7.8904 9.58966 7.8904 10.9798 9.20429C11.0497 9.27497 11.0904 9.37476 11.0924 9.48011Z`})}),li=()=>(0,Y.jsxs)(`svg`,{width:`28`,height:`13`,viewBox:`0 0 28 13`,"aria-hidden":`true`,children:[(0,Y.jsx)(`rect`,{opacity:`0.35`,x:`0.5`,y:`0.5`,width:`24`,height:`12`,rx:`3.8`,fill:`none`,stroke:`currentColor`}),(0,Y.jsx)(`path`,{opacity:`0.4`,fill:`currentColor`,d:`M26 4.78125V8.85672C26.8047 8.51155 27.328 7.70859 27.328 6.81899C27.328 5.92938 26.8047 5.12642 26 4.78125Z`}),(0,Y.jsx)(`rect`,{x:`2`,y:`2`,width:`21`,height:`9`,rx:`2.5`,fill:`currentColor`})]}),ui=(0,J.createContext)({});function di({children:e,device:t=`iphone`,canvas:n=`default`,typography:r=`mobile`,density:i=`comfortable`,statusBar:a=`dark`,homeIndicator:o,maxHeight:s,headerOverlay:c=!1,screenRef:l,label:u=`Phone preview`,header:d,footer:f,className:p}){let m=ai[t],h=(0,J.useContext)(ui),g=we(),_=(0,J.useMemo)(()=>({...g,breakpoint:`mobile`,typography:h.typography??r,density:h.density??i}),[g,h.typography,h.density,r,i]),v=(0,J.useRef)(null),ee=(0,J.useRef)(null),[te,y]=(0,J.useState)(0),[ne,re]=(0,J.useState)(0);(0,J.useLayoutEffect)(()=>{let e=ee.current;if(!c||!e)return;let t=()=>{y(e.offsetHeight);let t=e.querySelector(`.zen-top-nav__fold`)?.offsetHeight??0,n=e.querySelector(`.zen-top-nav[data-bar="overlay"] > .zen-top-nav__bar`)?.offsetHeight??0;re(e.offsetHeight-Math.max(0,t-n))};t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[c]);let b=Math.min(oi(t),s?s/m.height:1),[x,S]=(0,J.useState)(b);(0,J.useLayoutEffect)(()=>{let e=v.current?.parentElement;if(!e)return;let t=()=>{let t=getComputedStyle(e),n=e.clientWidth-parseFloat(t.paddingLeft)-parseFloat(t.paddingRight)-32;n<=0||S(Math.min(b,Math.floor(n)/m.width))};t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[b,m.width]);let C={width:m.width,height:m.height,transform:x<1?`scale(${x})`:void 0},w={...C,"--zen-safe-area-top":`${m.top}px`,"--zen-safe-area-bottom":`${m.bottom}px`,"--platform-phone-header-height":`${te}px`,"--platform-phone-header-pinned":`${ne}px`,...d||f?{}:{"--zen-app-shell-height":`${m.height}px`}};return(0,Y.jsxs)(`div`,{ref:v,className:`platform-phone-fit`,"data-snippet-unwrap":!0,style:{width:Math.round(m.width*x),height:Math.round(m.height*x),"--platform-phone-radius":`${m.radius}px`},children:[(0,Y.jsx)(`span`,{className:`platform-phone-fit__bezel`,style:C,"aria-hidden":`true`,"data-snippet-skip":!0}),(0,Y.jsxs)(`div`,{className:[`platform-phone`,p].filter(Boolean).join(` `),"data-snippet-unwrap":!0,"data-device":t,"data-canvas":n,"data-typography":h.typography??r,"data-density":h.density??i,"data-breakpoint":`mobile`,"data-footer":f?`true`:void 0,"data-header-overlay":c&&d?`true`:void 0,"data-zen-overlay-root":``,style:w,role:`group`,"aria-label":`${u} (${m.label}, ${m.width}×${m.height})`,children:[(0,Y.jsxs)(se,{value:_,children:[d?(0,Y.jsx)(`div`,{ref:ee,className:`platform-phone__header`,"data-snippet-unwrap":!0,children:d}):null,(0,Y.jsx)(`div`,{ref:l,className:`platform-phone__screen`,"data-snippet-unwrap":!0,children:e}),f?(0,Y.jsx)(`div`,{className:`platform-phone__footer`,"data-snippet-unwrap":!0,children:f}):null]}),(0,Y.jsxs)(`div`,{className:`platform-phone__status`,"data-tone":a,"data-device":t,"aria-hidden":`true`,"data-snippet-skip":!0,children:[(0,Y.jsx)(`span`,{className:`platform-phone__time`,children:`9:41`}),m.island?(0,Y.jsx)(`span`,{className:`platform-phone__island`}):null,(0,Y.jsxs)(`span`,{className:`platform-phone__levels`,children:[(0,Y.jsx)(si,{}),(0,Y.jsx)(ci,{}),(0,Y.jsx)(li,{})]})]}),(0,Y.jsx)(`span`,{className:`platform-phone__home`,"data-tone":o??a,"aria-hidden":`true`,"data-snippet-skip":!0})]})]})}function fi({app:e,...t}){let n=(0,J.useRef)(null);return(0,Y.jsx)(di,{...t,screenRef:n,children:(0,Y.jsx)(e,{scrollRef:n})})}var pi=`.zen-side-panel[data-closable='true']:not([data-state='closing']), .zen-popover, .zen-sidebar__submenu, [aria-modal='true'], [role='menu'], [role='listbox']`;function mi(e,t,n){let[r,i]=(0,J.useState)(!1),a=(0,J.useRef)(0),o=(0,J.useCallback)(()=>{a.current=window.scrollY,i(!0)},[]),s=(0,J.useCallback)(()=>i(!1),[]);return(0,J.useEffect)(()=>{let o=t.current?.closest(n);if(!r||!o)return;let s=[],c=o.closest(`.official-platform`)??document.body;for(let e=o;e!==c&&e.parentElement;e=e.parentElement)for(let t of Array.from(e.parentElement.children))t===e||!(t instanceof HTMLElement)||t.inert||t.querySelector(`.official-portal-root`)||t.matches(`.official-portal-root`)||(t.inert=!0,s.push(t));let l=document.documentElement,{overflow:u,overflowAnchor:d}=l.style;l.style.overflow=`hidden`,l.style.overflowAnchor=`none`,t.current?.focus();let f=e=>{e.key!==`Escape`||e.defaultPrevented||(e.target instanceof HTMLElement?e.target:null)?.closest(`input, textarea, select, [contenteditable='true'], td, th`)||document.querySelector(`.zen-side-panel[data-closable='true']:not([data-state='closing']), .zen-popover, .zen-sidebar__submenu, [aria-modal='true'], [role='menu'], [role='listbox']`)||i(!1)};return window.addEventListener(`keydown`,f,!0),()=>{window.removeEventListener(`keydown`,f,!0),s.forEach(e=>{e.inert=!1}),l.style.overflow=u,window.scrollTo({top:a.current,behavior:`instant`}),e.current?.focus({preventScroll:!0}),requestAnimationFrame(()=>{window.scrollTo({top:a.current,behavior:`instant`}),l.style.overflowAnchor=d})}},[r,e,t,n]),{fullScreen:r,enter:o,exit:s}}function hi({buttonRef:e,onEnter:t}){return(0,Y.jsx)(f,{ref:e,appearance:`main`,level:`tertiary`,size:`xs`,startIcon:(0,Y.jsx)(Re,{name:`icon-maximize-01-line`,decorative:!0}),onClick:t,children:`Full screen`})}var gi=2500,_i=16,vi=`(max-width: 599.98px)`;function yi(){let[e,t]=(0,J.useState)(()=>typeof window<`u`&&window.matchMedia(vi).matches);return(0,J.useEffect)(()=>{let e=window.matchMedia(vi),n=()=>t(e.matches);return n(),e.addEventListener(`change`,n),()=>e.removeEventListener(`change`,n)},[]),e}function bi(){return(0,Y.jsx)(z,{orientation:`vertical`,decorative:!0,className:`platform-fullscreen-bar__divider`})}function xi({title:e,onExit:t,exitRef:n,children:r}){let i=yi(),[a,o]=(0,J.useState)(!0),s=(0,J.useRef)(null);return(0,J.useEffect)(()=>{let e=0,t=null,n=()=>{let e=s.current?.getBoundingClientRect();return!!(t&&e&&t.x>=e.left-_i&&t.x<=e.right+_i&&t.y>=e.top-_i&&t.y<=e.bottom+_i)},r=()=>n()||!!s.current?.querySelector(`:focus-visible`),i=()=>{window.clearTimeout(e),e=window.setTimeout(()=>{r()?i():o(!1)},gi)},a=e=>{t={x:e.clientX,y:e.clientY},o(!0),i()};return i(),window.addEventListener(`pointermove`,a,{passive:!0}),window.addEventListener(`pointerdown`,a,{passive:!0}),()=>{window.clearTimeout(e),window.removeEventListener(`pointermove`,a),window.removeEventListener(`pointerdown`,a)}},[]),(0,Y.jsx)(`div`,{className:`platform-fullscreen-dock`,children:(0,Y.jsxs)(`div`,{ref:s,className:`platform-fullscreen-bar`,role:`group`,"aria-label":`Full screen controls`,"data-shown":a?`true`:`false`,onFocus:()=>o(!0),children:[e&&!i?(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(j,{as:`span`,textStyle:`Body/Small/Medium`,tone:`base`,className:`platform-fullscreen-bar__title`,title:e,children:e}),(0,Y.jsx)(bi,{})]}):null,r?(0,Y.jsxs)(Y.Fragment,{children:[r,(0,Y.jsx)(bi,{})]}):null,(0,Y.jsx)(Si,{exitRef:n,onExit:t})]})})}function Si({onExit:e,exitRef:t}){let n=yi();return(0,Y.jsxs)(f,{ref:t,appearance:`main`,level:`tertiary`,size:`sm`,"aria-label":`Exit full screen`,"aria-keyshortcuts":`Escape`,startIcon:(0,Y.jsx)(Re,{name:`icon-minimize-01-line`,decorative:!0}),onClick:e,children:[`Exit`,n?null:(0,Y.jsx)(`kbd`,{className:`platform-fullscreen-bar__key`,"aria-hidden":`true`,children:`Esc`})]})}var Ci=e=>typeof e==`object`&&!!e&&!Array.isArray(e);function wi(e){let t=[],n=[];for(let[r,i]of Object.entries(e)){let e=Array.isArray(i)?i:[i];if(!e.every(Ci))return null;t.push(`${r}:${Array.isArray(i)?e.length:`-`}`),n.push(...e)}return{shape:t.join(`,`),records:n}}var Ti=0,Ei=new Set,Di=!1;function Oi(){Di&&(Di=!1,Ti+=1,Ei.forEach(e=>e()))}var ki=typeof window>`u`?void 0:window.__registerBeforePerformReactRefresh;ki?.(()=>{Di&&setTimeout(Oi,0)});function Ai(){Di||(Di=!0,setTimeout(Oi,ki?1e3:150))}function ji(e,t,n){if(!e)return n;let r=e.data[t],i=r&&wi(r),a=wi(n);return!r||!i||!a||i.shape!==a.shape?(e.data[t]=n,n):(i.records.forEach((e,t)=>{for(let n of Object.keys(e))n in a.records[t]||delete e[n];Object.assign(e,a.records[t])}),Ai(),r)}var Mi=e=>(Ei.add(e),()=>{Ei.delete(e)}),Ni=()=>(0,J.useSyncExternalStore)(Mi,()=>Ti,()=>Ti);function Pi({title:e,controls:t,children:n,code:r,previewClassName:i,screen:a=!1}){let o=(0,J.useContext)(it),s=(0,J.useRef)(null),c=(0,J.useRef)(null),{fullScreen:l,enter:u,exit:d}=mi(s,c,`.platform-example-row`);return(0,Y.jsxs)(ei,{className:`platform-example-panel platform-example-panel--stack`,children:[(0,Y.jsx)(`h2`,{className:`platform-main-component__title`,children:e}),a&&!l?(0,Y.jsx)(`div`,{className:`platform-playground-screen`,children:(0,Y.jsx)(hi,{buttonRef:s,onEnter:u})}):null,(0,Y.jsx)(ti,{"aria-label":`${e} playground controls`,children:t}),(0,Y.jsxs)(`div`,{"data-typography":o,className:[`platform-example-row`,i].filter(Boolean).join(` `),"data-fullscreen":l?`true`:void 0,role:l?`dialog`:void 0,"aria-label":l?`${e} playground, full screen`:void 0,children:[n,l?(0,Y.jsx)(xi,{title:`${e} playground`,exitRef:c,onExit:d}):null]}),(0,Y.jsx)(Qr,{code:r})]})}var Fi=(e,t=e)=>({id:e,label:t}),Ii=`/Zen-DS/studio/assets/avatar-bao-CC5XVckX.webp`,Li=`/Zen-DS/studio/assets/avatar-chi-BvprBFny.webp`,Ri=`/Zen-DS/studio/assets/avatar-duy-DJ_y7GoG.webp`,zi=`/Zen-DS/studio/assets/site-cafe-Bt0AeK3t.webp`,Bi={name:`Đìzai Studio`,initial:`Đ`},Vi=new Date(2026,8,30,15,20),Hi=`2026-09-30`,Ui={khoa:{name:`Khoa Dang`,role:`Managing director`,initials:`KD`,theme:`neutral`},alex:{name:`Alex Duong`,role:`Design lead`,initials:`AD`,theme:`blue`},bao:{name:`Bao Nguyen`,role:`Product designer`,initials:`BN`,theme:`green`,photo:Ii},chi:{name:`Chi Tran`,role:`UX researcher`,initials:`CT`,theme:`pink`,photo:Li},em:{name:`Em Pham`,role:`Brand designer`,initials:`EP`,theme:`orange`},"minh-anh":{name:`Minh Anh Vo`,role:`Motion designer`,initials:`MV`,theme:`violet`},gia:{name:`Gia Pham`,role:`Engineering lead`,initials:`GP`,theme:`indigo`},duy:{name:`Duy Le`,role:`Frontend engineer`,initials:`DL`,theme:`teal`,photo:Ri},hana:{name:`Hana Kim`,role:`Product manager`,initials:`HK`,theme:`plum`}},Wi=`khoa`,Gi=Ui[Wi],Ki={"hanoi-metro":{name:`Hanoi Metro`,initials:`HM`,theme:`red`},lotus:{name:`Lotus Coffee Co.`,initials:`LC`,theme:`orange`},"vina-health":{name:`Vina Health`,initials:`VH`,theme:`green`},mekong:{name:`Mekong Travel`,initials:`MT`,theme:`teal`},ledgerly:{name:`Ledgerly`,initials:`LE`,theme:`indigo`},kova:{name:`Kova Capital`,initials:`KC`,theme:`blue`},"studio-marin":{name:`Studio Marin`,initials:`SM`,theme:`violet`},"saigon-bloom":{name:`Saigon Bloom`,initials:`SB`,theme:`pink`}},qi=[{id:`design`,label:`Design`,capacity:1260},{id:`engineering`,label:`Engineering`,capacity:2800},{id:`product`,label:`Product`,capacity:840}],Ji=[{label:`Jan`,revenue:148200,costs:112400,hours:{design:980,engineering:2150,product:610}},{label:`Feb`,revenue:139600,costs:108900,hours:{design:890,engineering:1980,product:560}},{label:`Mar`,revenue:156900,costs:114300,hours:{design:1010,engineering:2210,product:640}},{label:`Apr`,revenue:161300,costs:116800,hours:{design:980,engineering:2150,product:630}},{label:`May`,revenue:168400,costs:118200,hours:{design:1010,engineering:2230,product:640}},{label:`Jun`,revenue:172800,costs:121500,hours:{design:1030,engineering:2270,product:650}},{label:`Jul`,revenue:169500,costs:122900,hours:{design:1e3,engineering:2260,product:640}},{label:`Aug`,revenue:181200,costs:124100,hours:{design:1070,engineering:2330,product:680}},{label:`Sep`,revenue:190700,costs:126400,hours:{design:1040,engineering:2310,product:690}}],Yi=Ji.slice(-6),Xi=Ji.length-Yi.length,Zi=`Apr – Sep 2026`,Qi={"this-month":{label:`This month`,name:`September 2026`,range:`Sep 1 – Sep 30, 2026`,end:`2026-09-30`,months:[8],previous:[7],previousName:`August`,previousEnd:`2026-08-31`},"last-month":{label:`Last month`,name:`August 2026`,range:`Aug 1 – Aug 31, 2026`,end:`2026-08-31`,months:[7],previous:[6],previousName:`July`,previousEnd:`2026-07-31`},"this-quarter":{label:`This quarter`,name:`Q3 2026`,range:`Jul 1 – Sep 30, 2026`,end:`2026-09-30`,months:[6,7,8],previous:[3,4,5],previousName:`Q2`,previousEnd:`2026-06-30`},"last-quarter":{label:`Last quarter`,name:`Q2 2026`,range:`Apr 1 – Jun 30, 2026`,end:`2026-06-30`,months:[3,4,5],previous:[0,1,2],previousName:`Q1`,previousEnd:`2026-03-31`}},$i=Object.keys(Qi),ea=[`On track`,`At risk`,`Off track`],ta={"On track":`green`,"At risk":`yellow`,"Off track":`red`},na={"Off track":0,"At risk":1,"On track":2},ra=[{id:`ticketing`,name:`Ticketing platform`,client:`hanoi-metro`,lead:`gia`,health:`At risk`,start:`2026-01-12`,due:`2026-12-15`,budget:42e4,billed:335200,revenue:[38200,39500,40100,36800,37900,38400]},{id:`rewards`,name:`Rewards app`,client:`lotus`,lead:`bao`,health:`On track`,start:`2026-03-02`,due:`2026-11-20`,budget:26e4,billed:183700,revenue:[24800,26100,27400,25900,28600,29300],cover:{src:zi,alt:`Two cups of coffee on a long café table`},team:[`bao`,`chi`,`duy`]},{id:`patient`,name:`Patient app`,client:`vina-health`,lead:`duy`,health:`Off track`,start:`2026-02-09`,due:`2026-10-23`,budget:15e4,billed:162500,revenue:[21300,22e3,21700,19800,20400,18900],icon:`icon-heart-line`},{id:`booking`,name:`Booking redesign`,client:`mekong`,lead:`chi`,health:`On track`,start:`2026-04-06`,due:`2026-10-30`,budget:12e4,billed:9e4,revenue:[9600,14200,15800,16400,17100,16900],icon:`icon-calendar-line`},{id:`tokens`,name:`Design system`,client:`ledgerly`,lead:`alex`,health:`On track`,start:`2026-05-11`,due:`2026-10-16`,budget:72e3,billed:60500,revenue:[0,8400,12600,13200,12800,13500],icon:`icon-palette-line`},{id:`investor`,name:`Investor portal`,client:`kova`,lead:`hana`,health:`At risk`,start:`2026-08-03`,due:`2027-01-15`,budget:96e3,billed:25500,revenue:[0,0,0,0,11200,14300]},{id:`brand`,name:`Brand refresh`,client:`studio-marin`,lead:`minh-anh`,health:`On track`,start:`2026-07-06`,due:`2026-10-21`,budget:36e3,billed:25100,revenue:[0,0,0,7400,9100,8600],icon:`icon-star-01-line`},{id:`store`,name:`Online store`,client:`saigon-bloom`,lead:`em`,health:`On track`,start:`2026-09-28`,due:`2026-12-04`,budget:38e3,billed:2400,revenue:[0,0,0,0,0,2400]}],ia=[{id:`prototype`,project:`rewards`,at:new Date(`2026-09-30T15:07`),title:`Checkout prototype shared`,by:`bao`},{id:`token-set`,project:`tokens`,at:new Date(`2026-09-30T11:40`),title:`Token set approved`,client:`ledgerly`,icon:`icon-file-check-line`,theme:`green`},{id:`ticketing-risk`,project:`ticketing`,at:new Date(`2026-09-30T09:05`),title:`Marked at risk`,by:`gia`},{id:`inv-0139`,project:`booking`,at:new Date(`2026-09-29T16:12`),title:`INV-0139 paid`,client:`mekong`,icon:`icon-bank-note-01-line`,theme:`green`},{id:`launch`,project:`patient`,at:new Date(`2026-09-29T10:30`),title:`Launch moved to Oct 23`,by:`duy`},{id:`q-0031`,project:`store`,at:new Date(`2026-09-28T11:20`),title:`Quote Q-0031 accepted`,client:`saigon-bloom`,icon:`icon-file-check-line`,theme:`blue`},{id:`brand-guide`,project:`brand`,at:new Date(`2026-09-28T09:40`),title:`Brand guide shared`,by:`minh-anh`},{id:`interviews`,project:`booking`,at:new Date(`2026-09-24T14:10`),title:`6 user interviews booked`,by:`chi`},{id:`inv-0142`,project:`rewards`,at:new Date(`2026-09-16T09:00`),title:`INV-0142 overdue`,client:`lotus`,icon:`icon-clock-line`,theme:`red`},{id:`scope`,project:`investor`,at:new Date(`2026-09-14T14:30`),title:`12 screens added to scope`,by:`hana`}],aa=6,oa=[{id:`overdue`,project:`rewards`,title:`INV-0142 is 15 days overdue`,caption:`Lotus Coffee Co. · Due Sep 15`,icon:`icon-clock-line`,theme:`red`},{id:`off-track`,project:`patient`,title:`Patient app is off track`,caption:`Over budget · Yesterday at 10:30 am`,icon:`icon-alert-triangle-line`,theme:`orange`},{id:`quote`,project:`store`,title:`Saigon Bloom accepted a quote`,caption:`Q-0031 · Monday at 11:20 am`,icon:`icon-file-check-line`,theme:`blue`}],sa=[{id:`overview`,label:`Overview`},{id:`projects`,label:`Projects`},{id:`clients`,label:`Clients`},{id:`invoices`,label:`Invoices`},{id:`time`,label:`Time`},{id:`reports`,label:`Reports`}],ca=[{id:`time`,label:`Time`,icon:`icon-clock-line`},{id:`reports`,label:`Reports`,icon:`icon-bar-chart-01-line`},{id:`settings`,label:`Settings`,icon:`icon-settings-01-line`}];function la({children:e}){return Ne()?.layout===`mobile`?(0,Y.jsx)(Y.Fragment,{children:e}):null}function ua({title:e,entries:t,open:n,onOpenChange:r}){let i=t.filter(e=>e.type!==`separator`&&e.type!==`group`&&!e.disabled);return(0,Y.jsx)(ie,{type:`action`,open:n,onOpenChange:r,title:e,items:i.map(({id:e,label:t,icon:n,danger:r})=>({id:e,label:t,icon:n,destructive:r})),onSelect:e=>{r(!1),i.find(t=>t.id===e.id)?.onSelect?.()}})}var da=e=>e<12?`Good morning`:e<18?`Good afternoon`:`Good evening`,fa=e=>e.reduce((e,t)=>e+t,0),pa=new Intl.NumberFormat(`en-US`,{style:`currency`,currency:`USD`,minimumFractionDigits:0,maximumFractionDigits:0}),ma=new Intl.NumberFormat(`en-US`,{style:`currency`,currency:`USD`,notation:`compact`,maximumFractionDigits:1}),ha=e=>pa.format(e),ga=e=>ma.format(e),_a=e=>`${Math.round(e).toLocaleString(`en-US`)} h`,va=e=>`${Math.round(e)}%`,ya=e=>new Date(`${e}T00:00`).toLocaleDateString(`en-US`,{month:`short`,day:`numeric`,year:`numeric`}),ba=e=>e.toLocaleTimeString(`en-US`,{hour:`numeric`,minute:`2-digit`}).toLowerCase(),xa=e=>new Date(e.getFullYear(),e.getMonth(),e.getDate()).getTime();function Sa(e){let t=Math.floor((Vi.getTime()-e.getTime())/6e4);if(t<1)return`Just now`;if(t<60)return`${W(t,`minute`)} ago`;let n=Math.round((xa(Vi)-xa(e))/864e5);return n===0?ba(e):n===1?`Yesterday at ${ba(e)}`:n<7?`${e.toLocaleDateString(`en-US`,{weekday:`long`})} at ${ba(e)}`:e.getFullYear()===Vi.getFullYear()?`${e.toLocaleDateString(`en-US`,{month:`short`,day:`numeric`})} at ${ba(e)}`:e.toLocaleDateString(`en-US`,{month:`short`,day:`numeric`,year:`numeric`})}function Ca(e){let t=e.map(e=>Ji[e]),n=fa(t.map(e=>e.revenue)),r=fa(t.map(e=>e.costs)),i=fa(t.map(e=>fa(Object.values(e.hours)))),a=fa(qi.map(e=>e.capacity))*t.length;return{revenue:n,costs:r,profit:n-r,margin:(n-r)/n*100,billable:i,utilization:i/a*100}}var wa=(e,t)=>fa(t.map(t=>e.revenue[t-Xi]??0)),Ta=(e,t)=>e.filter(e=>e.start<=t);function Ea(e,t,n){let r=t===`%`?`${Math.abs(e)}%`:t===`pts`?`${Math.abs(e)} ${Math.abs(e)===1?`pt`:`pts`}`:`${Math.abs(e)}`,i=t===`count`||e===0?`normal`:e>0?`positive`:`negative`;return{direction:i,label:i===`normal`&&e!==0?`${e>0?`+`:`−`}${r}`:r,subLabel:`vs. ${n}`}}var Da={project:(e,t)=>e.name.localeCompare(t.name),revenue:(e,t)=>e.earned-t.earned,lead:(e,t)=>Ui[e.lead].name.localeCompare(Ui[t.lead].name),due:(e,t)=>e.due.localeCompare(t.due),status:(e,t)=>na[e.health]-na[t.health]||t.earned-e.earned},Oa=(e,t)=>e.includes(t)?e.filter(e=>e!==t):[...e,t],ka={name:``,client:``,lead:``,budget:``,due:``},Aa=e=>{let t=e.replace(/[$,\s]/g,``);return/^\d+(\.\d{1,2})?$/.test(t)?Number(t):NaN},ja=e=>{let t=/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(e.trim());if(!t)return null;let n=new Date(Number(t[3]),Number(t[1])-1,Number(t[2]));return n.getMonth()===Number(t[1])-1?`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,`0`)}-${String(n.getDate()).padStart(2,`0`)}`:null};function Ma({project:e,cover:t,onOpen:n}){let r=we()?.breakpoint===`mobile`;return(0,Y.jsxs)(ge,{as:`section`,surface:`surface`,radius:r?`xl`:`2xl`,padding:`xs`,"aria-labelledby":`dashboard-featured`,children:[(0,Y.jsx)(Pe,{src:t.src,alt:t.alt,ratio:1.25,radius:r?`md`:`lg`}),(0,Y.jsx)(ge,{padding:`md`,children:(0,Y.jsxs)(M,{gap:`md`,children:[(0,Y.jsxs)(M,{gap:`3xs`,children:[(0,Y.jsx)(V,{level:2,id:`dashboard-featured`,textStyle:`Heading/4`,children:e.name}),(0,Y.jsxs)(j,{textStyle:`Body/Small/Regular`,tone:`light`,children:[Ki[e.client].name,` · Due `,ya(e.due)]})]}),(0,Y.jsxs)(M,{direction:`row`,gap:`sm`,justify:`between`,align:`center`,children:[(0,Y.jsx)(v,{size:`sm`,items:(e.team??[e.lead]).map(e=>({src:Ui[e].photo,alt:Ui[e].name,theme:Ui[e].theme,children:Ui[e].initials}))}),(0,Y.jsx)(l,{size:`sm`,level:`primary`,icon:`icon-arrow-narrow-up-right-line`,"aria-label":`Open ${e.name}`,onClick:n})]})]})})]})}function Na(){let{toast:e,dismiss:t}=re(),r=we()?.breakpoint===`mobile`,[c,u]=(0,J.useState)(`this-quarter`),[d,m]=(0,J.useState)(`revenue`),[h,_]=(0,J.useState)(ra),[v,ne]=(0,J.useState)(ia),[T,E]=(0,J.useState)(``),[O,A]=(0,J.useState)([]),[se,ce]=(0,J.useState)({columnId:`revenue`,direction:`desc`}),[N,P]=(0,J.useState)(null),[F,I]=(0,J.useState)(oa.length),[pe,me]=(0,J.useState)(!1),[R,z]=(0,J.useState)(null),[he,B]=(0,J.useState)(null),ve=(0,J.useRef)(null),ye=(0,J.useRef)(null),xe=(0,J.useRef)(null),Se=(0,J.useRef)(0),U=Qi[c],Te=Ca(U.months),Ee=Ca(U.previous),De=Ta(h,U.end),K=Ta(h,U.previousEnd),Oe=U.months[U.months.length-1]-Xi,ke=d===`profit`,Ae=ke?Te.profit:Te.revenue,Ne=ke?Ee.profit:Ee.revenue,Pe=Ea(Math.round((Ae-Ne)/Ne*100),`%`,U.previousName),Fe=ke?`${va(Te.margin)} margin, ${va(Ee.margin)} in ${U.previousName}`:U.name,Ie=Ea(Math.round(Te.utilization)-Math.round(Ee.utilization),`pts`,U.previousName),Le=Ea(De.length-K.length,`count`,U.previousName),ze=e=>fa(U.months.map(t=>Ji[t].hours[e])),Be=e=>e.budget?e.billed/e.budget*100:0,He=De.filter(e=>e.billed>e.budget).sort((e,t)=>t.billed-t.budget-(e.billed-e.budget))[0],Ge=De.filter(e=>e.due>Hi&&e.id!==He?.id).sort((e,t)=>e.due.localeCompare(t.due)).slice(0,3),qe=h.find(e=>e.cover),Ye=T.trim().toLowerCase(),Xe=De.map(e=>({...e,earned:wa(e,U.months)})).filter(e=>(!Ye||e.name.toLowerCase().includes(Ye)||Ki[e.client].name.toLowerCase().includes(Ye))&&(!O.length||O.includes(e.health))),Qe=se?[...Xe].sort((e,t)=>Da[se.columnId](e,t)*(se.direction===`asc`?1:-1)):Xe,$e=t=>e({title:`${t} isn't part of this demo`}),et=e=>P({type:`project`,id:e}),tt=e=>{e||P(null)},nt=e=>{!T.trim()&&e.trim()&&ve.current?.scrollIntoView({block:`nearest`}),E(e)},rt=(e,t)=>{let n=`activity-${++Se.current}`;return ne(r=>[{id:n,project:e,at:Vi,title:t,by:Wi},...r]),n},it=(n,r)=>{let i=n.health,a=e=>_(t=>t.map(t=>t.id===n.id?{...t,health:e}:t));a(r);let o=rt(n.id,`Marked ${r.toLowerCase()}`),s=e({title:`${n.name} marked ${r.toLowerCase()}`,action:{label:`Undo`,onClick:()=>{a(i),ne(e=>e.filter(e=>e.id!==o)),t(s)}}})},at=de({initialValues:ka,validate:e=>{let t=e.name.trim(),n=ja(e.due);return{name:t?h.some(e=>e.name.toLowerCase()===t.toLowerCase())?`There's already a project called ${t}`:void 0:`Enter a project name, like Loyalty app`,client:e.client?void 0:`Choose a client`,lead:e.lead?void 0:`Choose who leads the project`,budget:Aa(e.budget)>0?void 0:`Enter the budget, like 48,000`,due:n?n<=Hi?`Pick a day after today`:void 0:`Enter the date as MM/DD/YYYY`}},onSubmit:(n,{reset:r})=>{let i=`project-${++Se.current}`,a=n.name.trim(),o=n.client;_(e=>[...e,{id:i,name:a,client:o,lead:n.lead,health:`On track`,start:Hi,due:ja(n.due)??Hi,budget:Aa(n.budget),billed:0,revenue:[]}]),rt(i,`Project created`),me(!1),r();let s=e({title:`Project created`,children:`${a} · ${Ki[o].name}`,action:{label:`View`,onClick:()=>{et(i),t(s)}}})}}),ot=()=>{at.reset(),me(!0)},st=()=>e({title:`Overview exported`,children:`${U.name} · dizai-studio-overview.csv`}),ct=()=>{ve.current?.scrollIntoView({block:`start`}),xe.current?.focus({preventScroll:!0})},lt=()=>{I(0),P(e=>e?.type===`inbox`?null:{type:`inbox`})},ut=e=>{e||B(null)},dt=[{id:`profile`,label:`Profile`,icon:`icon-user-circle-line`,onSelect:()=>$e(`Profile`)},{id:`settings`,label:`Studio settings`,icon:`icon-settings-01-line`,onSelect:()=>$e(`Studio settings`)},{type:`separator`},{id:`sign-out`,label:`Sign out`,icon:`icon-log-out-01-line`,onSelect:()=>$e(`Signing out`)}],ft=e=>{if(e===`revenue`){let e=De.map(e=>({project:e,earned:wa(e,U.months)})).sort((e,t)=>t.earned-e.earned);return{title:`Revenue`,description:`${U.name}, by project`,items:[...e.map(({project:e,earned:t})=>({id:e.id,term:e.name,description:ha(t)})),{id:`other`,term:`Retainers and other work`,description:ha(Te.revenue-fa(e.map(e=>e.earned)))},{id:`total`,term:`Total`,description:ha(Te.revenue),emphasis:!0}]}}if(e===`margin`)return{title:`Profit margin`,description:`${U.name} · ${va(Te.margin)}, against ${va(Ee.margin)} in ${U.previousName}`,items:[{id:`revenue`,term:`Revenue`,description:ha(Te.revenue)},{id:`costs`,term:`Team and contractor costs`,description:ha(Te.costs)},{id:`profit`,term:`Profit`,description:ha(Te.profit),emphasis:!0}]};if(e===`hours`)return{title:`Billable hours by team`,description:`${U.name} · hours billed and share of capacity`,items:[...qi.map(e=>({id:e.id,term:e.label,description:`${_a(ze(e.id))} · ${va(ze(e.id)/(e.capacity*U.months.length)*100)}`})),{id:`all`,term:`All teams`,description:`${_a(Te.billable)} · ${va(Te.utilization)}`,emphasis:!0}]};let t=De.filter(e=>e.start>U.previousEnd).length;return{title:`Active projects`,description:`${U.name} · ${W(t,`project`)} started`,items:[...ea.map(e=>({id:e,term:e,description:W(De.filter(t=>t.health===e).length,`project`)})),{id:`total`,term:`Total`,description:W(De.length,`project`),emphasis:!0}]}},pt=(e,t,n=!1)=>(0,Y.jsx)(L,{size:t,shape:`square`,theme:Ki[e].theme,background:n?`solid`:`subtle`,alt:``,children:Ki[e].initials}),mt=(e,t)=>(0,Y.jsx)(L,{size:t,theme:Ui[e].theme,background:`subtle`,src:Ui[e].photo,alt:``,children:Ui[e].initials}),ht=e=>`by`in e?mt(e.by,`md`):(0,Y.jsx)(_e,{icon:e.icon,theme:e.theme,background:`subtle`,size:`md`}),gt=(e,t)=>[`by`in e?Ui[e.by].name:Ki[e.client].name,t?h.find(t=>t.id===e.project)?.name:void 0,Sa(e.at)].filter(Boolean).join(` · `),_t=(e,t)=>(0,Y.jsx)(l,{size:`sm`,level:`tertiary`,icon:`icon-chevron-right-line`,"aria-label":t,onClick:()=>P({type:`report`,id:e})}),vt=O.length>0,yt=vt||!Ye?(0,Y.jsx)(oe,{title:`No projects match`,headingLevel:3,size:`sm`,icon:`icon-search-medium-line`,secondaryAction:{label:`Clear filters`,onClick:()=>{A([]),xe.current?.focus()}},children:`Try another status.`}):(0,Y.jsx)(oe,{title:`No results for “${T.trim()}”`,headingLevel:3,size:`sm`,icon:`icon-search-medium-line`,secondaryAction:{label:`Clear search`,onClick:()=>{E(``),ye.current?.focus()}},children:`Search by project or client name.`}),bt=(0,Y.jsx)(Re,{name:`icon-check-line`,size:`base`,decorative:!0}),xt={variant:`advanced`,size:r?`md`:`sm`,dropdown:!0,selectionMode:`multiple`,selected:vt,selectionCount:O.length,onClearSelection:()=>A([])},St=O.length===1?O[0]:`Status`,Ct=[{id:`project`,header:`Project`,sortable:!0,cell:e=>(0,Y.jsx)(fe,{bold:!0,media:pt(e.client,`sm`,!0),caption:Ki[e.client].name,children:e.name})},{id:`lead`,header:`Lead`,width:`200px`,sortable:!0,cell:e=>(0,Y.jsx)(fe,{media:mt(e.lead,`sm`),children:Ui[e.lead].name})},{id:`due`,header:`Due`,width:`144px`,sortable:!0,cell:e=>(0,Y.jsx)(g,{children:ya(e.due)})},{id:`revenue`,header:`Revenue`,width:`128px`,align:`right`,sortable:!0,cell:e=>(0,Y.jsx)(g,{children:ha(e.earned)})},{id:`status`,header:`Status`,width:`136px`,sortable:!0,cell:e=>(0,Y.jsx)(te,{children:(0,Y.jsx)(Ve,{theme:ta[e.health],background:`subtle`,children:e.health})})}],wt,Tt=N?.type===`project`?h.find(e=>e.id===N.id):void 0;if(N?.type===`inbox`)wt=(0,Y.jsx)(Ce,{type:`standard`,title:`Notifications`,open:!0,onOpenChange:tt,children:(0,Y.jsx)(q,{"aria-label":`Notifications`,children:oa.map(e=>(0,Y.jsx)(s,{title:e.title,caption:e.caption,leading:(0,Y.jsx)(_e,{icon:e.icon,theme:e.theme,background:`subtle`,size:`md`}),onClick:()=>et(e.project)},e.id))})});else if(N?.type===`activity`)wt=(0,Y.jsx)(Ce,{type:`standard`,title:`Recent activity`,open:!0,onOpenChange:tt,children:(0,Y.jsx)(q,{"aria-label":`Recent activity`,children:v.map(e=>(0,Y.jsx)(s,{title:e.title,caption:gt(e,!0),leading:ht(e),onClick:()=>et(e.project)},e.id))})});else if(Tt){let e=Ui[Tt.lead],t=Be(Tt),n=v.filter(e=>e.project===Tt.id);wt=(0,Y.jsx)(Ce,{type:`standard`,title:Tt.name,description:Ki[Tt.client].name,open:!0,onOpenChange:tt,primaryAction:{label:`Open project`,onClick:()=>$e(`The project page`)},secondaryAction:Tt.health===`On track`?{label:`Mark at risk`,onClick:()=>it(Tt,`At risk`)}:{label:`Mark on track`,onClick:()=>it(Tt,`On track`)},children:(0,Y.jsxs)(M,{gap:`lg`,children:[(0,Y.jsxs)(M,{direction:`row`,gap:`md`,justify:`between`,align:`start`,children:[(0,Y.jsx)(We,{size:`md`,icon:!1,label:`Revenue in ${U.name}`,value:ha(wa(Tt,U.months))}),(0,Y.jsx)(Ve,{theme:ta[Tt.health],background:`subtle`,children:Tt.health})]}),(0,Y.jsx)(je,{theme:`status`,scale:`quota`,value:Math.min(t,100),label:`${va(t)} of budget billed`}),(0,Y.jsx)(Je,{divider:!0,items:[{id:`lead`,term:`Lead`,description:`${e.name} · ${e.role}`},{id:`started`,term:`Started`,description:ya(Tt.start)},{id:`due`,term:`Due`,description:ya(Tt.due)},{id:`budget`,term:`Budget`,description:ha(Tt.budget)},{id:`billed`,term:`Billed to date`,description:ha(Tt.billed)}]}),n.length?(0,Y.jsxs)(M,{gap:`xs`,children:[(0,Y.jsx)(V,{level:3,children:`Recent activity`}),(0,Y.jsx)(q,{"aria-label":`Recent activity on ${Tt.name}`,children:n.map(e=>(0,Y.jsx)(s,{title:e.title,caption:gt(e,!1),leading:ht(e)},e.id))})]}):null]})})}else if(N?.type===`report`){let e=ft(N.id);wt=(0,Y.jsx)(Ce,{type:`standard`,size:`small`,title:e.title,description:e.description,open:!0,onOpenChange:tt,children:(0,Y.jsxs)(M,{gap:`lg`,children:[N.id===`hours`?(0,Y.jsx)(y,{initialIndex:Oe,height:220,format:_a,"aria-label":`Billable hours by team and month, ${Zi}`,series:qi.map(e=>({id:e.id,label:e.label})),data:Yi.map(e=>({label:e.label,values:e.hours}))},c):null,(0,Y.jsx)(Je,{divider:!0,items:e.items})]})})}let Et=(0,Y.jsx)(Ke,{ref:ye,"aria-label":`Search projects`,placeholder:`Search projects`,value:T,onValueChange:nt,onKeyDown:e=>{e.key===`Enter`&&Qe[0]&&(e.preventDefault(),et(Qe[0].id))}}),Dt=r?(0,Y.jsx)(i,{variant:`advanced`,size:`md`,dropdown:!0,leading:`icon-calendar-line`,"aria-haspopup":`dialog`,"aria-expanded":R===`period`,onClick:()=>z(`period`),children:U.label}):(0,Y.jsx)(i,{variant:`advanced`,size:`md`,dropdown:!0,leading:`icon-calendar-line`,popoverLabel:`Period`,popoverItems:$i.map(e=>({id:e,label:Qi[e].label,selected:e===c})),onPopoverSelect:e=>u(e.id),children:U.label}),Ot=da(Vi.getHours()),kt=Gi.name.split(` `)[0];return(0,Y.jsxs)(C,{pattern:`top-bar`,header:(0,Y.jsx)(a,{leading:(0,Y.jsxs)(M,{direction:`row`,gap:`xl`,align:`center`,children:[(0,Y.jsxs)(M,{direction:`row`,gap:`xs`,align:`center`,width:`hug`,children:[(0,Y.jsx)(L,{size:`sm`,shape:`square`,theme:`neutral`,background:`solid`,alt:``,children:Bi.initial}),(0,Y.jsx)(j,{as:`span`,textStyle:`Heading/4`,wrap:!1,children:Bi.name})]}),(0,Y.jsx)(ue,{variant:`subtle`,"aria-label":`Pages`,value:`overview`,items:sa,onValueChange:e=>{e!==`overview`&&$e(sa.find(t=>t.id===e)?.label??`This page`)}})]}),actions:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(ge,{width:240,children:Et}),(0,Y.jsx)(Ze,{icon:`icon-bell-01-line`,"aria-label":`Notifications`,count:F,"aria-expanded":N?.type===`inbox`,onClick:lt}),(0,Y.jsx)(S,{align:`end`,trigger:(0,Y.jsx)(le,{name:Gi.name}),items:dt})]}),main:(0,Y.jsx)(ge,{paddingY:`lg`,children:(0,Y.jsxs)(M,{direction:`row`,gap:`md`,justify:`between`,align:`end`,wrap:!0,children:[(0,Y.jsxs)(M,{gap:`xs`,children:[(0,Y.jsxs)(V,{level:1,textStyle:`Display/2`,children:[Ot,`, `,(0,Y.jsx)(j,{as:`span`,textStyle:`Display/2`,tone:`light`,children:kt})]}),(0,Y.jsxs)(j,{tone:`base`,children:[U.name,` · `,U.range]})]}),(0,Y.jsxs)(M,{direction:`row`,gap:`xs`,align:`center`,width:`hug`,wrap:!0,children:[Dt,(0,Y.jsx)(f,{level:`tertiary`,startIcon:`icon-download-01-line`,onClick:st,children:`Export`}),(0,Y.jsx)(f,{level:`primary`,startIcon:`icon-plus-line`,onClick:ot,children:`New project`})]})]})})}),topNavigation:(0,Y.jsx)(k,{title:`Overview`,largeTitle:`Hi, ${kt}`,controlBar:Et,leading:(0,Y.jsx)(le,{name:Gi.name,"aria-haspopup":`dialog`,"aria-expanded":he===`account`,onClick:()=>B(`account`)}),trailing:[{icon:`icon-plus-line`,label:`New project`,onClick:ot},{icon:`icon-bell-01-line`,label:F?`Notifications, ${F} new`:`Notifications`,dot:F>0,onClick:lt},{icon:`icon-dots-horizontal-line`,label:`More actions`,onClick:()=>B(`actions`)}]}),bottomNavigation:(0,Y.jsx)(x,{"aria-label":Bi.name,value:`overview`,showLabels:!0,onValueChange:e=>{e===`more`?B(`pages`):e!==`overview`&&$e([...sa,...ca].find(t=>t.id===e)?.label??`This page`)},items:[{id:`overview`,label:`Overview`,icon:`icon-home-03-line`,selectedIcon:`icon-home-03-solid`},{id:`projects`,label:`Projects`,icon:`icon-folder-line`,selectedIcon:`icon-folder-solid`},{id:`clients`,label:`Clients`,icon:`icon-briefcase-line`,selectedIcon:`icon-briefcase-solid`},{id:`invoices`,label:`Invoices`,icon:`icon-receipt-line`,selectedIcon:`icon-receipt-solid`},{id:`more`,label:`More`,icon:`icon-dots-horizontal-line`}]}),sidePanel:wt,children:[(0,Y.jsx)(la,{children:(0,Y.jsxs)(M,{direction:`row`,gap:`sm`,align:`center`,wrap:!0,children:[Dt,(0,Y.jsx)(j,{as:`span`,tone:`base`,children:U.range})]})}),(0,Y.jsxs)(M,{gap:`xl`,children:[(0,Y.jsxs)(H,{as:`section`,"aria-label":`Overview`,columns:`repeat(auto-fit, minmax(min(100%, 560px), 1fr))`,gap:`md`,children:[(0,Y.jsxs)(M,{gap:`md`,children:[(0,Y.jsx)(Ue,{theme:`default`,as:`section`,"aria-labelledby":`dashboard-hero`,children:(0,Y.jsxs)(M,{gap:`lg`,children:[(0,Y.jsxs)(M,{direction:`row`,gap:`md`,justify:`between`,align:`start`,wrap:!0,children:[(0,Y.jsxs)(M,{gap:`2xs`,children:[(0,Y.jsx)(V,{level:2,id:`dashboard-hero`,textStyle:`Body/Extra/Medium`,children:ke?`Profit`:`Revenue`}),(0,Y.jsxs)(M,{direction:`row`,gap:`sm`,align:`center`,wrap:!0,children:[(0,Y.jsx)(j,{as:`span`,textStyle:`Display/1`,tabularNumbers:!0,children:ga(Ae)}),(0,Y.jsx)(G,{trend:Pe.direction,subLabel:Pe.subLabel,children:Pe.label})]}),(0,Y.jsx)(j,{textStyle:`Body/Small/Regular`,tone:`light`,children:Fe})]}),(0,Y.jsxs)(M,{direction:`row`,gap:`xs`,align:`center`,width:`hug`,wrap:!0,children:[(0,Y.jsx)(ae,{"aria-label":`Measure`,value:d,onValueChange:e=>m(e),options:[{id:`revenue`,label:`Revenue`},{id:`profit`,label:`Profit`}]}),_t(ke?`margin`:`revenue`,ke?`Profit margin breakdown`:`Revenue breakdown`)]})]}),(0,Y.jsx)(D,{initialIndex:Oe,height:r?220:280,format:ga,color:`var(--zen-color-background-neutral-subtle-default)`,activeColor:`var(--zen-color-background-support-brand-solid)`,"aria-label":`${ke?`Profit`:`Revenue`} per month, ${Zi}`,data:Yi.map(e=>({label:e.label,value:ke?e.revenue-e.costs:e.revenue}))},`${c}-${d}`)]})}),(0,Y.jsx)(H,{columns:1,height:`fill`,children:(0,Y.jsx)(Ue,{theme:`default`,as:`section`,"aria-labelledby":`dashboard-landing`,children:(0,Y.jsxs)(M,{gap:`md`,children:[(0,Y.jsxs)(M,{direction:`row`,gap:`sm`,justify:`between`,align:`center`,children:[(0,Y.jsxs)(M,{gap:`3xs`,children:[(0,Y.jsx)(V,{level:2,id:`dashboard-landing`,textStyle:`Body/Extra/Medium`,children:`Due next`}),(0,Y.jsx)(j,{textStyle:`Body/Small/Regular`,tone:`light`,children:`Share of the budget billed`})]}),(0,Y.jsx)(f,{level:`tertiary`,size:`sm`,onClick:ct,children:`All projects`})]}),(0,Y.jsx)(q,{"aria-labelledby":`dashboard-landing`,children:Ge.map(e=>(0,Y.jsx)(s,{title:e.name,leading:(0,Y.jsx)(_e,{icon:e.icon??`icon-folder-line`,theme:`neutral`,background:`solid`,size:`lg`}),trailing:(0,Y.jsx)(j,{as:`span`,textStyle:`Heading/4`,tabularNumbers:!0,children:va(Be(e))}),onClick:()=>et(e.id),children:(0,Y.jsxs)(M,{gap:`xs`,children:[(0,Y.jsxs)(M,{direction:`row`,gap:`2xs`,align:`center`,wrap:!0,children:[(0,Y.jsx)(j,{as:`span`,textStyle:`Body/Base/Bold`,children:e.name}),(0,Y.jsxs)(j,{as:`span`,textStyle:`Body/Small/Regular`,tone:`light`,children:[Ki[e.client].name,` · `,ya(e.due)]})]}),(0,Y.jsx)(je,{theme:`neutral`,value:Math.min(Be(e),100),"aria-label":`${e.name}: ${va(Be(e))} of the budget billed`})]})},e.id))})]})})})]}),(0,Y.jsxs)(H,{columns:`repeat(auto-fit, minmax(min(100%, 260px), 1fr))`,gap:`md`,children:[(0,Y.jsxs)(M,{gap:`md`,children:[He?(0,Y.jsx)(Ue,{theme:`solid`,color:`neutral`,as:`section`,"aria-labelledby":`dashboard-attention`,children:(0,Y.jsxs)(M,{gap:`xl`,children:[(0,Y.jsxs)(M,{direction:`row`,gap:`sm`,justify:`between`,align:`center`,children:[(0,Y.jsx)(V,{level:2,id:`dashboard-attention`,textStyle:`Body/Extra/Medium`,children:He.name}),(0,Y.jsx)(Ve,{theme:`inverse`,leadingIcon:!1,children:`Over budget`})]}),(0,Y.jsxs)(M,{gap:`2xs`,children:[(0,Y.jsx)(j,{as:`span`,textStyle:r?`Heading/1`:`Display/2`,tabularNumbers:!0,children:ha(He.billed-He.budget)}),(0,Y.jsxs)(j,{textStyle:`Body/Small/Regular`,tone:`light`,children:[`Billed over a `,ha(He.budget),` budget. Due `,ya(He.due),`.`]})]}),(0,Y.jsx)(f,{level:`tertiary`,onClick:()=>et(He.id),children:`Review budget`})]})}):null,(0,Y.jsx)(H,{columns:1,height:`fill`,children:(0,Y.jsx)(Ue,{theme:`default`,as:`section`,"aria-labelledby":`dashboard-activity`,children:(0,Y.jsxs)(M,{gap:`xs`,children:[(0,Y.jsxs)(M,{direction:`row`,gap:`sm`,justify:`between`,align:`center`,children:[(0,Y.jsx)(V,{level:2,id:`dashboard-activity`,textStyle:`Body/Extra/Medium`,children:`Recent activity`}),v.length>aa?(0,Y.jsx)(j,{as:`span`,textStyle:`Body/Base/Medium`,children:(0,Y.jsx)(b,{as:`button`,tone:`inherit`,"aria-expanded":N?.type===`activity`,onClick:()=>P({type:`activity`}),children:`Show all`})}):null]}),(0,Y.jsx)(q,{"aria-labelledby":`dashboard-activity`,children:v.slice(0,aa).map(e=>(0,Y.jsx)(s,{title:e.title,caption:gt(e,!0),leading:ht(e),onClick:()=>et(e.project)},e.id))})]})})})]}),(0,Y.jsxs)(M,{gap:`md`,children:[qe?.cover?(0,Y.jsx)(Ma,{project:qe,cover:qe.cover,onOpen:()=>et(qe.id)}):null,(0,Y.jsx)(H,{columns:1,height:`fill`,children:(0,Y.jsx)(Ue,{theme:`default`,as:`section`,"aria-labelledby":`dashboard-hours`,children:(0,Y.jsxs)(M,{gap:`md`,children:[(0,Y.jsxs)(M,{direction:`row`,gap:`sm`,justify:`between`,align:`start`,children:[(0,Y.jsxs)(M,{gap:`2xs`,children:[(0,Y.jsx)(V,{level:2,id:`dashboard-hours`,textStyle:`Body/Extra/Medium`,children:`Utilization`}),(0,Y.jsx)(G,{trend:Ie.direction,subLabel:Ie.subLabel,children:Ie.label})]}),_t(`hours`,`Billable hours by team`)]}),(0,Y.jsx)(w,{size:`medium`,value:va(Te.utilization),label:`of capacity`,format:_a,"aria-label":`Billable hours by team, ${U.name}`,data:qi.map(e=>({id:e.id,label:e.label,value:ze(e.id)}))},c)]})})})]})]})]}),(0,Y.jsxs)(M,{ref:ve,as:`section`,gap:`md`,"aria-labelledby":`dashboard-projects`,children:[(0,Y.jsxs)(M,{direction:`row`,gap:`sm`,justify:`between`,align:`center`,wrap:!0,children:[(0,Y.jsxs)(M,{direction:`row`,gap:`xs`,align:`center`,width:`hug`,wrap:!0,children:[(0,Y.jsx)(V,{level:2,textStyle:`Heading/4`,id:`dashboard-projects`,children:`Active projects`}),(0,Y.jsx)(be,{value:De.length}),(0,Y.jsx)(G,{trend:Le.direction,subLabel:Le.subLabel,children:Le.label})]}),(0,Y.jsxs)(M,{direction:`row`,gap:`xs`,align:`center`,width:`hug`,children:[r?(0,Y.jsx)(i,{ref:xe,...xt,"aria-haspopup":`dialog`,"aria-expanded":R===`status`,onClick:()=>z(`status`),children:St}):(0,Y.jsx)(i,{ref:xe,...xt,popoverMultiple:!0,popoverLabel:`Status`,popoverItems:ea.map(e=>({id:e,label:e,selected:O.includes(e)})),onPopoverSelect:e=>A(t=>Oa(t,e.id)),children:St}),_t(`projects`,`Active projects breakdown`)]})]}),r?Qe.length?(0,Y.jsx)(q,{"aria-labelledby":`dashboard-projects`,children:Qe.map(e=>(0,Y.jsx)(s,{title:e.name,caption:Ki[e.client].name,leading:pt(e.client,`md`),trailing:(0,Y.jsxs)(M,{gap:`2xs`,align:`end`,children:[(0,Y.jsx)(j,{as:`span`,textStyle:`Body/Base/Bold`,children:ha(e.earned)}),(0,Y.jsx)(Ve,{size:`sm`,theme:ta[e.health],background:`subtle`,children:e.health})]}),selected:Tt?.id===e.id,onClick:()=>et(e.id)},e.id))}):yt:(0,Y.jsx)(o,{"aria-labelledby":`dashboard-projects`,rows:Qe,getRowId:e=>e.id,columns:Ct,sort:se,onSortChange:ce,currentRowId:Tt?.id,onRowClick:e=>et(e.id),empty:yt}),Qe.length?(0,Y.jsxs)(j,{textStyle:`Body/Small/Regular`,tone:`base`,children:[W(Qe.length,`project`),` · `,ha(fa(Qe.map(e=>e.earned))),` in `,U.name]}):null]})]}),(0,Y.jsx)(ua,{title:Gi.name,entries:dt,open:he===`account`,onOpenChange:ut}),(0,Y.jsx)(ua,{title:`Studio overview`,open:he===`actions`,onOpenChange:ut,entries:[{id:`export`,label:`Export overview`,icon:`icon-download-01-line`,onSelect:st}]}),(0,Y.jsx)(ua,{title:`More`,open:he===`pages`,onOpenChange:ut,entries:ca.map(e=>({...e,onSelect:()=>$e(e.label)}))}),(0,Y.jsxs)(Me,{open:pe,onOpenChange:me,title:`New project`,description:`It starts on track and joins Active projects.`,onSubmit:at.handleSubmit,primaryAction:{label:`Create project`},secondaryAction:{label:`Cancel`},children:[(0,Y.jsx)(p,{label:`Project name`,placeholder:`Loyalty app`,autoComplete:`off`,"data-autofocus":``,...at.field(`name`)}),(0,Y.jsxs)(H,{columns:{mobile:1,desktop:2},gap:`md`,align:`start`,children:[(0,Y.jsx)(ee,{label:`Client`,placeholder:`Choose a client`,options:Object.keys(Ki).map(e=>({label:Ki[e].name,value:e})),...at.selectField(`client`)}),(0,Y.jsx)(ee,{label:`Lead`,placeholder:`Choose a lead`,options:Object.keys(Ui).map(e=>({label:Ui[e].name,value:e})),...at.selectField(`lead`)})]}),(0,Y.jsxs)(H,{columns:{mobile:1,desktop:2},gap:`md`,align:`start`,children:[(0,Y.jsx)(p,{label:`Budget`,inputMode:`decimal`,leading:`icon-currency-dollar-line`,placeholder:`48,000`,autoComplete:`off`,...at.field(`budget`)}),(0,Y.jsx)(n,{label:`Due date`,...at.dateField(`due`)})]})]}),(0,Y.jsx)(ie,{open:R===`period`,onOpenChange:e=>{e||z(null)},title:`Period`,children:(0,Y.jsx)(q,{"aria-label":`Period`,children:$i.map(e=>(0,Y.jsx)(s,{title:Qi[e].label,caption:Qi[e].range,selected:e===c,trailing:e===c?bt:void 0,onClick:()=>{u(e),z(null)}},e))})}),(0,Y.jsx)(ie,{open:R===`status`,onOpenChange:e=>{e||z(null)},title:`Status`,primaryAction:{label:`Show ${W(Qe.length,`project`)}`},children:(0,Y.jsx)(q,{"aria-label":`Status`,children:ea.map(e=>{let t=O.includes(e);return(0,Y.jsx)(s,{title:e,selected:t,trailing:t?bt:void 0,onClick:()=>A(t=>Oa(t,e))},e)})})})]})}var Pa=`/**
 * Template: dashboard (a product studio's operations overview). Copy it into your app, then replace the sample data and
 * handlers. Render it inside your app's <ZenProvider>. Uses only @zen-ds/react components, no custom CSS.
 *
 * - AppShell, top-bar pattern. The top row: the brand and the pages (Tabs), then Search (filters the projects; Enter opens
 *   the first match), Notifications (a docked Side Panel) and the account menu. Its Main row: the greeting in Display/2 with
 *   the period Chip, Export (Tertiary) and New project (Primary → a validated ModalForm). The period scopes every figure.
 * - The overview is two halves in columns, not rows of equal tiles: each question gets the form that answers it, the cards'
 *   seams are staggered and the columns end at one foot (a Grid with height="fill" stretches the last card).
 *   · How are we doing? Revenue or Profit (Segmented), its figure, trend and months in one card; the bar of the period's last
 *     month carries the colour. · What lands next? The three nearest due dates and the share of the budget billed.
 *   · What needs me? The project furthest over budget, the one Solid card. · What happened? The latest activity.
 *   · What are we making? A project with its picture and team. · Are we busy? Utilization and hours by team.
 *   The chevrons open the exact figures in a Side Panel.
 * - Active projects, its own section straight on the page: a Status filter chip and a sortable Table (an open List on phones).
 *   A row opens the project in a Side Panel, where Mark at risk / Mark on track changes its status and offers Undo.
 * - Phone and upright tablet (the shell's mobile layout, below 1024px): a TopNavigation with the account (its menu in a
 *   Bottom Sheet), New project, Notifications, More (Export) and the Search under the title; the
 *   period open the page; a Bottom Navigation holds the first four pages and More (the rest in a sheet). On a
 *   phone the period and Status chips open their choices in Bottom Sheets.
 */
import { useRef, useState, type ReactNode } from "react";
import {
  AppShell,
  AppShellAccount,
  AppShellAction,
  AppShellHeader,
  Avatar,
  AvatarStack,
  Badge,
  BadgeCounter,
  BarChart,
  BottomNavigation,
  BottomSheet,
  Box,
  Button,
  Card,
  Chip,
  DateField,
  DescriptionList,
  DockIcon,
  DonutChart,
  EmptyState,
  Grid,
  Heading,
  Icon,
  IconButton,
  Image,
  InputField,
  Link,
  List,
  ListItem,
  Menu,
  Metric,
  MetricTrend,
  ModalForm,
  ProgressBar,
  Search,
  Segmented,
  SelectField,
  SidePanel,
  Stack,
  StackBarChart,
  Table,
  TableBadges,
  TableMedia,
  TableText,
  Tabs,
  Text,
  TopNavigation,
  plural,
  useAppShell,
  useFormState,
  useToast,
  useZen,
  type AvatarTheme,
  type BadgeTheme,
  type DescriptionListItem,
  type DockIconTheme,
  type IconName,
  type MenuEntry,
  type MenuItemData,
  type TableColumn,
  type TableSort,
} from "@zen-ds/react";
import baoPhoto from "./assets/person-bao.webp";
import chiPhoto from "./assets/person-chi.webp";
import duyPhoto from "./assets/person-duy.webp";
import rewardsPhoto from "./assets/project-rewards.webp";

/* ── Sample data: replace with your own ─────────────────────────────── */
const workspace = { name: "Đìzai Studio", initial: "Đ" };
/** "Now" for the sample data: Wednesday, Sep 30, 2026 at 3:20 pm. */
const NOW = new Date(2026, 8, 30, 15, 20);
const TODAY = "2026-09-30";

type PersonId = "khoa" | "alex" | "bao" | "chi" | "em" | "minh-anh" | "gia" | "duy" | "hana";
const people: Record<PersonId, { name: string; role: string; initials: string; theme: AvatarTheme; photo?: string }> = {
  khoa: { name: "Khoa Dang", role: "Managing director", initials: "KD", theme: "neutral" },
  alex: { name: "Alex Duong", role: "Design lead", initials: "AD", theme: "blue" },
  bao: { name: "Bao Nguyen", role: "Product designer", initials: "BN", theme: "green", photo: baoPhoto },
  chi: { name: "Chi Tran", role: "UX researcher", initials: "CT", theme: "pink", photo: chiPhoto },
  em: { name: "Em Pham", role: "Brand designer", initials: "EP", theme: "orange" },
  "minh-anh": { name: "Minh Anh Vo", role: "Motion designer", initials: "MV", theme: "violet" },
  gia: { name: "Gia Pham", role: "Engineering lead", initials: "GP", theme: "indigo" },
  duy: { name: "Duy Le", role: "Frontend engineer", initials: "DL", theme: "teal", photo: duyPhoto },
  hana: { name: "Hana Kim", role: "Product manager", initials: "HK", theme: "plum" },
};
/** The signed-in person. */
const ME: PersonId = "khoa";
const me = people[ME];

type ClientId = "hanoi-metro" | "lotus" | "vina-health" | "mekong" | "ledgerly" | "kova" | "studio-marin" | "saigon-bloom";
const clients: Record<ClientId, { name: string; initials: string; theme: AvatarTheme }> = {
  "hanoi-metro": { name: "Hanoi Metro", initials: "HM", theme: "red" },
  lotus: { name: "Lotus Coffee Co.", initials: "LC", theme: "orange" },
  "vina-health": { name: "Vina Health", initials: "VH", theme: "green" },
  mekong: { name: "Mekong Travel", initials: "MT", theme: "teal" },
  ledgerly: { name: "Ledgerly", initials: "LE", theme: "indigo" },
  kova: { name: "Kova Capital", initials: "KC", theme: "blue" },
  "studio-marin": { name: "Studio Marin", initials: "SM", theme: "violet" },
  "saigon-bloom": { name: "Saigon Bloom", initials: "SB", theme: "pink" },
};

/** Billable teams; capacity is their billable hours a month (people × 140 h). */
type TeamId = "design" | "engineering" | "product";
const teams: Array<{ id: TeamId; label: string; capacity: number }> = [
  { id: "design", label: "Design", capacity: 1260 },
  { id: "engineering", label: "Engineering", capacity: 2800 },
  { id: "product", label: "Product", capacity: 840 },
];
/** The studio's books for 2026 so far: revenue and costs in USD, billable hours per team. */
type Month = { label: string; revenue: number; costs: number; hours: Record<TeamId, number> };
const months: Month[] = [
  { label: "Jan", revenue: 148200, costs: 112400, hours: { design: 980, engineering: 2150, product: 610 } },
  { label: "Feb", revenue: 139600, costs: 108900, hours: { design: 890, engineering: 1980, product: 560 } },
  { label: "Mar", revenue: 156900, costs: 114300, hours: { design: 1010, engineering: 2210, product: 640 } },
  { label: "Apr", revenue: 161300, costs: 116800, hours: { design: 980, engineering: 2150, product: 630 } },
  { label: "May", revenue: 168400, costs: 118200, hours: { design: 1010, engineering: 2230, product: 640 } },
  { label: "Jun", revenue: 172800, costs: 121500, hours: { design: 1030, engineering: 2270, product: 650 } },
  { label: "Jul", revenue: 169500, costs: 122900, hours: { design: 1000, engineering: 2260, product: 640 } },
  { label: "Aug", revenue: 181200, costs: 124100, hours: { design: 1070, engineering: 2330, product: 680 } },
  { label: "Sep", revenue: 190700, costs: 126400, hours: { design: 1040, engineering: 2310, product: 690 } },
];
/** Both charts show the last six months. */
const chartMonths = months.slice(-6);
const chartOffset = months.length - chartMonths.length;
const chartRange = "Apr – Sep 2026";

/** Each period is compared with the one before it; \`months\` index into the books above. */
type PeriodId = "this-month" | "last-month" | "this-quarter" | "last-quarter";
type Period = { label: string; name: string; range: string; end: string; months: number[]; previous: number[]; previousName: string; previousEnd: string };
const periods: Record<PeriodId, Period> = {
  "this-month": { label: "This month", name: "September 2026", range: "Sep 1 – Sep 30, 2026", end: "2026-09-30", months: [8], previous: [7], previousName: "August", previousEnd: "2026-08-31" },
  "last-month": { label: "Last month", name: "August 2026", range: "Aug 1 – Aug 31, 2026", end: "2026-08-31", months: [7], previous: [6], previousName: "July", previousEnd: "2026-07-31" },
  "this-quarter": { label: "This quarter", name: "Q3 2026", range: "Jul 1 – Sep 30, 2026", end: "2026-09-30", months: [6, 7, 8], previous: [3, 4, 5], previousName: "Q2", previousEnd: "2026-06-30" },
  "last-quarter": { label: "Last quarter", name: "Q2 2026", range: "Apr 1 – Jun 30, 2026", end: "2026-06-30", months: [3, 4, 5], previous: [0, 1, 2], previousName: "Q1", previousEnd: "2026-03-31" },
};
const periodIds = Object.keys(periods) as PeriodId[];

type Health = "On track" | "At risk" | "Off track";
const healths: Health[] = ["On track", "At risk", "Off track"];
const healthTheme: Record<Health, BadgeTheme> = { "On track": "green", "At risk": "yellow", "Off track": "red" };
const healthRank: Record<Health, number> = { "Off track": 0, "At risk": 1, "On track": 2 };
/** Client projects. \`revenue\` runs April to September (the chart months); \`billed\` is everything invoiced so far.
 *  A project with a \`cover\` (its picture) and a \`team\` can be the overview's featured one. */
type Project = { id: string; name: string; client: ClientId; lead: PersonId; health: Health; start: string; due: string; budget: number; billed: number; revenue: number[]; icon?: IconName; cover?: { src: string; alt: string }; team?: PersonId[] };
const seedProjects: Project[] = [
  { id: "ticketing", name: "Ticketing platform", client: "hanoi-metro", lead: "gia", health: "At risk", start: "2026-01-12", due: "2026-12-15", budget: 420000, billed: 335200, revenue: [38200, 39500, 40100, 36800, 37900, 38400] },
  { id: "rewards", name: "Rewards app", client: "lotus", lead: "bao", health: "On track", start: "2026-03-02", due: "2026-11-20", budget: 260000, billed: 183700, revenue: [24800, 26100, 27400, 25900, 28600, 29300], cover: { src: rewardsPhoto, alt: "Two cups of coffee on a long café table" }, team: ["bao", "chi", "duy"] },
  { id: "patient", name: "Patient app", client: "vina-health", lead: "duy", health: "Off track", start: "2026-02-09", due: "2026-10-23", budget: 150000, billed: 162500, revenue: [21300, 22000, 21700, 19800, 20400, 18900], icon: "icon-heart-line" },
  { id: "booking", name: "Booking redesign", client: "mekong", lead: "chi", health: "On track", start: "2026-04-06", due: "2026-10-30", budget: 120000, billed: 90000, revenue: [9600, 14200, 15800, 16400, 17100, 16900], icon: "icon-calendar-line" },
  { id: "tokens", name: "Design system", client: "ledgerly", lead: "alex", health: "On track", start: "2026-05-11", due: "2026-10-16", budget: 72000, billed: 60500, revenue: [0, 8400, 12600, 13200, 12800, 13500], icon: "icon-palette-line" },
  { id: "investor", name: "Investor portal", client: "kova", lead: "hana", health: "At risk", start: "2026-08-03", due: "2027-01-15", budget: 96000, billed: 25500, revenue: [0, 0, 0, 0, 11200, 14300] },
  { id: "brand", name: "Brand refresh", client: "studio-marin", lead: "minh-anh", health: "On track", start: "2026-07-06", due: "2026-10-21", budget: 36000, billed: 25100, revenue: [0, 0, 0, 7400, 9100, 8600], icon: "icon-star-01-line" },
  { id: "store", name: "Online store", client: "saigon-bloom", lead: "em", health: "On track", start: "2026-09-28", due: "2026-12-04", budget: 38000, billed: 2400, revenue: [0, 0, 0, 0, 0, 2400] },
];

/** Recent activity, newest first. The title is the event; the caption says who, on which project and when. People
 * lead with their Avatar, client events with a Dock Icon. */
type Activity = { id: string; project: string; at: Date; title: string } & ({ by: PersonId } | { client: ClientId; icon: IconName; theme: DockIconTheme });
const seedActivity: Activity[] = [
  { id: "prototype", project: "rewards", at: new Date("2026-09-30T15:07"), title: "Checkout prototype shared", by: "bao" },
  { id: "token-set", project: "tokens", at: new Date("2026-09-30T11:40"), title: "Token set approved", client: "ledgerly", icon: "icon-file-check-line", theme: "green" },
  { id: "ticketing-risk", project: "ticketing", at: new Date("2026-09-30T09:05"), title: "Marked at risk", by: "gia" },
  { id: "inv-0139", project: "booking", at: new Date("2026-09-29T16:12"), title: "INV-0139 paid", client: "mekong", icon: "icon-bank-note-01-line", theme: "green" },
  { id: "launch", project: "patient", at: new Date("2026-09-29T10:30"), title: "Launch moved to Oct 23", by: "duy" },
  { id: "q-0031", project: "store", at: new Date("2026-09-28T11:20"), title: "Quote Q-0031 accepted", client: "saigon-bloom", icon: "icon-file-check-line", theme: "blue" },
  { id: "brand-guide", project: "brand", at: new Date("2026-09-28T09:40"), title: "Brand guide shared", by: "minh-anh" },
  { id: "interviews", project: "booking", at: new Date("2026-09-24T14:10"), title: "6 user interviews booked", by: "chi" },
  { id: "inv-0142", project: "rewards", at: new Date("2026-09-16T09:00"), title: "INV-0142 overdue", client: "lotus", icon: "icon-clock-line", theme: "red" },
  { id: "scope", project: "investor", at: new Date("2026-09-14T14:30"), title: "12 screens added to scope", by: "hana" },
];
const ACTIVITY_PREVIEW = 6;

const notices: Array<{ id: string; project: string; title: string; caption: string; icon: IconName; theme: DockIconTheme }> = [
  { id: "overdue", project: "rewards", title: "INV-0142 is 15 days overdue", caption: "Lotus Coffee Co. · Due Sep 15", icon: "icon-clock-line", theme: "red" },
  { id: "off-track", project: "patient", title: "Patient app is off track", caption: "Over budget · Yesterday at 10:30 am", icon: "icon-alert-triangle-line", theme: "orange" },
  { id: "quote", project: "store", title: "Saigon Bloom accepted a quote", caption: "Q-0031 · Monday at 11:20 am", icon: "icon-file-check-line", theme: "blue" },
];

/** The product's pages: Tabs in the top row. Settings is in the account menu. */
const pages = [
  { id: "overview", label: "Overview" },
  { id: "projects", label: "Projects" },
  { id: "clients", label: "Clients" },
  { id: "invoices", label: "Invoices" },
  { id: "time", label: "Time" },
  { id: "reports", label: "Reports" },
];
/** Phone: the Bottom Navigation holds the first four pages and More, which lists these. */
const morePages: Array<{ id: string; label: string; icon: IconName }> = [
  { id: "time", label: "Time", icon: "icon-clock-line" },
  { id: "reports", label: "Reports", icon: "icon-bar-chart-01-line" },
  { id: "settings", label: "Settings", icon: "icon-settings-01-line" },
];

/* ── Layout parts ────────────────────────────────────────────────────── */
/** Only in the shell's mobile layout (below 1024px), where the TopNavigation shows the title alone: the rest of the
 *  page's header (the period) opens the page instead. */
function MobileOnly({ children }: { children: ReactNode }) {
  return useAppShell()?.layout === "mobile" ? <>{children}</> : null;
}
/** A Menu's commands in an action Bottom Sheet (popovers are for pointers): no separators and nothing that's off;
 *  choosing one closes the sheet and runs it. */
function ActionSheet({ title, entries, open, onOpenChange }: { title: string; entries: MenuEntry[]; open: boolean; onOpenChange: (open: boolean) => void }) {
  const items = entries.filter((entry): entry is MenuItemData => entry.type !== "separator" && entry.type !== "group" && !entry.disabled);
  return (
    <BottomSheet type="action" open={open} onOpenChange={onOpenChange} title={title}
      items={items.map(({ id, label, icon, danger }) => ({ id, label, icon, destructive: danger }))}
      onSelect={(item) => { onOpenChange(false); items.find((entry) => entry.id === item.id)?.onSelect?.(); }} />
  );
}

/* ── Helpers ─────────────────────────────────────────────────────────── */
/** "Good afternoon" by the hour of the visit. */
const greetingAt = (hour: number) => (hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening");
const sum = (values: number[]) => values.reduce((total, value) => total + value, 0);
const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 0, maximumFractionDigits: 0 });
const usdShort = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", notation: "compact", maximumFractionDigits: 1 });
/** "$113,100" in tables and panels; "$541.4K" on tiles and chart axes (the panels hold the exact figures). */
const money = (value: number) => usd.format(value);
const moneyShort = (value: number) => usdShort.format(value);
const hours = (value: number) => \`\${Math.round(value).toLocaleString("en-US")} h\`;
const percent = (value: number) => \`\${Math.round(value)}%\`;
const formatDay = (iso: string) => new Date(\`\${iso}T00:00\`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

/** Timestamps follow one ladder: Just now · 13 minutes ago · 10:30 am · Yesterday at 10:30 am · Friday at 10:30 am ·
 * Sep 14 at 10:30 am · Dec 18, 2025. */
const clock = (date: Date) => date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }).toLowerCase();
const dayStart = (date: Date) => new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
function when(date: Date) {
  const minutes = Math.floor((NOW.getTime() - date.getTime()) / 60000);
  if (minutes < 1) return "Just now";
  if (minutes < 60) return \`\${plural(minutes, "minute")} ago\`;
  const days = Math.round((dayStart(NOW) - dayStart(date)) / 86400000);
  if (days === 0) return clock(date);
  if (days === 1) return \`Yesterday at \${clock(date)}\`;
  if (days < 7) return \`\${date.toLocaleDateString("en-US", { weekday: "long" })} at \${clock(date)}\`;
  if (date.getFullYear() === NOW.getFullYear()) return \`\${date.toLocaleDateString("en-US", { month: "short", day: "numeric" })} at \${clock(date)}\`;
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

/** A period's books: revenue, costs and profit, the margin, and utilization (billable hours ÷ capacity). */
function booksOf(indexes: number[]) {
  const picked = indexes.map((index) => months[index]);
  const revenue = sum(picked.map((month) => month.revenue));
  const costs = sum(picked.map((month) => month.costs));
  const billable = sum(picked.map((month) => sum(Object.values(month.hours))));
  const capacity = sum(teams.map((team) => team.capacity)) * picked.length;
  return { revenue, costs, profit: revenue - costs, margin: ((revenue - costs) / revenue) * 100, billable, utilization: (billable / capacity) * 100 };
}
/** A project's revenue in the given months; its figures start with the charts, in April. */
const revenueIn = (project: Project, indexes: number[]) => sum(indexes.map((index) => project.revenue[index - chartOffset] ?? 0));
/** Projects count as active from their start day; none has finished this year. */
const activeBy = (list: Project[], end: string) => list.filter((project) => project.start <= end);
/** "8%" · "1 pt" · "+2" (a neutral count keeps its sign) in the badge, "vs. Q2" beside it (Figma Metric-Trend); the
 *  direction colours the badge and its arrow carries the sign. */
function trendOf(delta: number, unit: "%" | "pts" | "count", against: string) {
  const amount = unit === "%" ? \`\${Math.abs(delta)}%\` : unit === "pts" ? \`\${Math.abs(delta)} \${Math.abs(delta) === 1 ? "pt" : "pts"}\` : \`\${Math.abs(delta)}\`;
  // More projects is neither good nor bad news, so that trend stays neutral.
  const direction = unit === "count" || delta === 0 ? "normal" : delta > 0 ? "positive" : "negative";
  const label = direction === "normal" && delta !== 0 ? \`\${delta > 0 ? "+" : "−"}\${amount}\` : amount;
  return { direction, label, subLabel: \`vs. \${against}\` } as const;
}

type Row = Project & { earned: number };
const sorters: Record<string, (a: Row, b: Row) => number> = {
  project: (a, b) => a.name.localeCompare(b.name),
  revenue: (a, b) => a.earned - b.earned,
  lead: (a, b) => people[a.lead].name.localeCompare(people[b.lead].name),
  due: (a, b) => a.due.localeCompare(b.due),
  status: (a, b) => healthRank[a.health] - healthRank[b.health] || b.earned - a.earned,
};
const toggle = (list: string[], value: string) => (list.includes(value) ? list.filter((item) => item !== value) : [...list, value]);

/* ── New project form: DateField speaks MM/DD/YYYY, the data ISO days; the budget is typed as text ── */
type ProjectValues = { name: string; client: string; lead: string; budget: string; due: string };
const blankProject: ProjectValues = { name: "", client: "", lead: "", budget: "", due: "" };
const parseAmount = (text: string) => { const clean = text.replace(/[$,\\s]/g, ""); return /^\\d+(\\.\\d{1,2})?$/.test(clean) ? Number(clean) : Number.NaN; };
const fromFieldDate = (text: string) => {
  const match = /^(\\d{1,2})\\/(\\d{1,2})\\/(\\d{4})$/.exec(text.trim());
  if (!match) return null;
  const date = new Date(Number(match[3]), Number(match[1]) - 1, Number(match[2]));
  if (date.getMonth() !== Number(match[1]) - 1) return null;
  return \`\${date.getFullYear()}-\${String(date.getMonth() + 1).padStart(2, "0")}-\${String(date.getDate()).padStart(2, "0")}\`;
};

type ReportId = "revenue" | "margin" | "hours" | "projects";
type Panel = { type: "project"; id: string } | { type: "report"; id: ReportId } | { type: "inbox" } | { type: "activity" } | null;

/** A project's picture and team in a tray: 8px of padding, and corners that share a centre with the tray's (24 − 8 = 16; on a
 *  phone the cards draw 20, so 20 − 8 = 12). */
function FeaturedProject({ project, cover, onOpen }: { project: Project; cover: { src: string; alt: string }; onOpen: () => void }) {
  const mobile = useZen()?.breakpoint === "mobile";
  return (
    <Box as="section" surface="surface" radius={mobile ? "xl" : "2xl"} padding="xs" aria-labelledby="dashboard-featured">
      <Image src={cover.src} alt={cover.alt} ratio={1.25} radius={mobile ? "md" : "lg"} />
      <Box padding="md">
        <Stack gap="md">
          <Stack gap="3xs">
            <Heading level={2} id="dashboard-featured" textStyle="Heading/4">{project.name}</Heading>
            <Text textStyle="Body/Small/Regular" tone="light">{clients[project.client].name} · Due {formatDay(project.due)}</Text>
          </Stack>
          <Stack direction="row" gap="sm" justify="between" align="center">
            <AvatarStack size="sm" items={(project.team ?? [project.lead]).map((id) => ({ src: people[id].photo, alt: people[id].name, theme: people[id].theme, children: people[id].initials }))} />
            <IconButton size="sm" level="primary" icon="icon-arrow-narrow-up-right-line" aria-label={\`Open \${project.name}\`} onClick={onOpen} />
          </Stack>
        </Stack>
      </Box>
    </Box>
  );
}

export function DashboardTemplate() {
  const { toast, dismiss } = useToast();
  const phone = useZen()?.breakpoint === "mobile";
  const [periodId, setPeriodId] = useState<PeriodId>("this-quarter");
  const [measure, setMeasure] = useState<"revenue" | "profit">("revenue");
  const [projects, setProjects] = useState(seedProjects);
  const [activity, setActivity] = useState(seedActivity);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string[]>([]);
  const [sort, setSort] = useState<TableSort | null>({ columnId: "revenue", direction: "desc" });
  const [panel, setPanel] = useState<Panel>(null);
  const [unread, setUnread] = useState(notices.length);
  const [creating, setCreating] = useState(false);
  // Phone: the period and Status chips open Bottom Sheets (popovers are for pointers).
  const [sheet, setSheet] = useState<"period" | "status" | null>(null);
  // The mobile layout's action sheets: the account menu, the page's other actions (More) and the rest of the navigation.
  const [phoneSheet, setPhoneSheet] = useState<"account" | "actions" | "pages" | null>(null);
  const projectsRef = useRef<HTMLElement>(null);
  // Clearing the search or the filter removes the button that did it, so focus goes back to the control.
  const searchRef = useRef<HTMLInputElement>(null);
  const statusRef = useRef<HTMLButtonElement>(null);
  const nextId = useRef(0);

  /* ── The period: this one's books against the one before ── */
  const period = periods[periodId];
  const books = booksOf(period.months);
  const before = booksOf(period.previous);
  const active = activeBy(projects, period.end);
  const activeBefore = activeBy(projects, period.previousEnd);
  // The period's last month is the highlighted bar of both charts; ←/→ move through the others.
  const activeMonth = period.months[period.months.length - 1] - chartOffset;

  /** The hero: revenue or profit, one figure with the months behind it. */
  const profitable = measure === "profit";
  const heroNow = profitable ? books.profit : books.revenue;
  const heroBefore = profitable ? before.profit : before.revenue;
  const heroTrend = trendOf(Math.round(((heroNow - heroBefore) / heroBefore) * 100), "%", period.previousName);
  const heroNote = profitable ? \`\${percent(books.margin)} margin, \${percent(before.margin)} in \${period.previousName}\` : period.name;
  const usedTrend = trendOf(Math.round(books.utilization) - Math.round(before.utilization), "pts", period.previousName);
  const countTrend = trendOf(active.length - activeBefore.length, "count", period.previousName);
  const teamHours = (team: TeamId) => sum(period.months.map((index) => months[index].hours[team]));

  /** What needs a decision: the project furthest over its budget. Then the three nearest due dates of the others. */
  const billedShare = (project: Project) => (project.budget ? (project.billed / project.budget) * 100 : 0);
  const overBudget = active.filter((project) => project.billed > project.budget).sort((a, b) => (b.billed - b.budget) - (a.billed - a.budget))[0];
  const landing = active.filter((project) => project.due > TODAY && project.id !== overBudget?.id).sort((a, b) => a.due.localeCompare(b.due)).slice(0, 3);
  const featured = projects.find((project) => project.cover);

  /* ── Active projects: the period's revenue, filtered by Search and Status, then sorted ── */
  const q = query.trim().toLowerCase();
  const matches = active
    .map((project): Row => ({ ...project, earned: revenueIn(project, period.months) }))
    .filter((project) => (!q || project.name.toLowerCase().includes(q) || clients[project.client].name.toLowerCase().includes(q))
      && (!statusFilter.length || statusFilter.includes(project.health)));
  const rows = sort ? [...matches].sort((a, b) => sorters[sort.columnId](a, b) * (sort.direction === "asc" ? 1 : -1)) : matches;

  /* ── Actions ── */
  const notInDemo = (label: string) => toast({ title: \`\${label} isn't part of this demo\` });
  const openProject = (id: string) => setPanel({ type: "project", id });
  const close = (open: boolean) => { if (!open) setPanel(null); };
  const search = (value: string) => {
    // The first letter brings the projects into view, where the matches show.
    if (!query.trim() && value.trim()) projectsRef.current?.scrollIntoView({ block: "nearest" });
    setQuery(value);
  };
  /** Adds a line to Recent activity, signed by you; returns its id so Undo can take it back. */
  const log = (project: string, title: string) => {
    const id = \`activity-\${++nextId.current}\`;
    setActivity((list) => [{ id, project, at: NOW, title, by: ME }, ...list]);
    return id;
  };
  /** A status change shows at once; Undo puts the old status back and drops the activity line. */
  const setHealth = (project: Project, health: Health) => {
    const previous = project.health;
    const mark = (next: Health) => setProjects((list) => list.map((item) => (item.id === project.id ? { ...item, health: next } : item)));
    mark(health);
    const entry = log(project.id, \`Marked \${health.toLowerCase()}\`);
    const id = toast({ title: \`\${project.name} marked \${health.toLowerCase()}\`, action: { label: "Undo", onClick: () => {
      mark(previous);
      setActivity((list) => list.filter((item) => item.id !== entry));
      dismiss(id);
    } } });
  };

  const projectForm = useFormState({
    initialValues: blankProject,
    validate: (values) => {
      const name = values.name.trim();
      const due = fromFieldDate(values.due);
      return {
        name: !name ? "Enter a project name, like Loyalty app"
          : projects.some((project) => project.name.toLowerCase() === name.toLowerCase()) ? \`There's already a project called \${name}\` : undefined,
        client: values.client ? undefined : "Choose a client",
        lead: values.lead ? undefined : "Choose who leads the project",
        budget: parseAmount(values.budget) > 0 ? undefined : "Enter the budget, like 48,000",
        due: !due ? "Enter the date as MM/DD/YYYY" : due <= TODAY ? "Pick a day after today" : undefined,
      };
    },
    onSubmit: (values, { reset }) => {
      const id = \`project-\${++nextId.current}\`;
      const name = values.name.trim();
      const client = values.client as ClientId;
      setProjects((list) => [...list, { id, name, client, lead: values.lead as PersonId, health: "On track", start: TODAY, due: fromFieldDate(values.due) ?? TODAY, budget: parseAmount(values.budget), billed: 0, revenue: [] }]);
      log(id, "Project created");
      setCreating(false);
      reset();
      const toastId = toast({ title: "Project created", children: \`\${name} · \${clients[client].name}\`, action: { label: "View", onClick: () => { openProject(id); dismiss(toastId); } } });
    },
  });
  const startProject = () => { projectForm.reset(); setCreating(true); };
  const exportOverview = () => toast({ title: "Overview exported", children: \`\${period.name} · dizai-studio-overview.csv\` });
  /** Brings Active projects into view and moves the focus there, so the keyboard goes on from its first control. */
  const showProjects = () => { projectsRef.current?.scrollIntoView({ block: "start" }); statusRef.current?.focus({ preventScroll: true }); };
  const toggleInbox = () => { setUnread(0); setPanel((current) => (current?.type === "inbox" ? null : { type: "inbox" })); };
  const closePhoneSheet = (open: boolean) => { if (!open) setPhoneSheet(null); };
  const accountItems: MenuEntry[] = [
    { id: "profile", label: "Profile", icon: "icon-user-circle-line", onSelect: () => notInDemo("Profile") },
    { id: "settings", label: "Studio settings", icon: "icon-settings-01-line", onSelect: () => notInDemo("Studio settings") },
    { type: "separator" },
    { id: "sign-out", label: "Sign out", icon: "icon-log-out-01-line", onSelect: () => notInDemo("Signing out") },
  ];

  /* ── Breakdowns behind the overview's cards: the exact figures of the period ── */
  const reportOf = (id: ReportId): { title: string; description: string; items: DescriptionListItem[] } => {
    if (id === "revenue") {
      const byProject = active.map((project) => ({ project, earned: revenueIn(project, period.months) })).sort((a, b) => b.earned - a.earned);
      return { title: "Revenue", description: \`\${period.name}, by project\`, items: [
        ...byProject.map(({ project, earned }) => ({ id: project.id, term: project.name, description: money(earned) })),
        { id: "other", term: "Retainers and other work", description: money(books.revenue - sum(byProject.map((item) => item.earned))) },
        { id: "total", term: "Total", description: money(books.revenue), emphasis: true },
      ] };
    }
    if (id === "margin") {
      return { title: "Profit margin", description: \`\${period.name} · \${percent(books.margin)}, against \${percent(before.margin)} in \${period.previousName}\`, items: [
        { id: "revenue", term: "Revenue", description: money(books.revenue) },
        { id: "costs", term: "Team and contractor costs", description: money(books.costs) },
        { id: "profit", term: "Profit", description: money(books.profit), emphasis: true },
      ] };
    }
    if (id === "hours") {
      return { title: "Billable hours by team", description: \`\${period.name} · hours billed and share of capacity\`, items: [
        ...teams.map((team) => ({ id: team.id, term: team.label, description: \`\${hours(teamHours(team.id))} · \${percent((teamHours(team.id) / (team.capacity * period.months.length)) * 100)}\` })),
        { id: "all", term: "All teams", description: \`\${hours(books.billable)} · \${percent(books.utilization)}\`, emphasis: true },
      ] };
    }
    const started = active.filter((project) => project.start > period.previousEnd).length;
    return { title: "Active projects", description: \`\${period.name} · \${plural(started, "project")} started\`, items: [
      ...healths.map((health) => ({ id: health, term: health, description: plural(active.filter((project) => project.health === health).length, "project") })),
      { id: "total", term: "Total", description: plural(active.length, "project"), emphasis: true },
    ] };
  };

  /* ── Rows and marks ── */
  /** A client's square initials; Solid in the table's first column, the row's name (\`lead\`; harness and audit
   *  table/first-column-avatar-solid, table-lead), Subtle elsewhere. */
  const clientMark = (client: ClientId, size: "sm" | "md", lead = false) => (
    <Avatar size={size} shape="square" theme={clients[client].theme} background={lead ? "solid" : "subtle"} alt="">{clients[client].initials}</Avatar>
  );
  const personMark = (id: PersonId, size: "sm" | "md") => (
    <Avatar size={size} theme={people[id].theme} background="subtle" src={people[id].photo} alt="">{people[id].initials}</Avatar>
  );
  const activityMark = (item: Activity) => ("by" in item
    ? personMark(item.by, "md")
    : <DockIcon icon={item.icon} theme={item.theme} background="subtle" size="md" />);
  /** "Bao Nguyen · Rewards app · 13 minutes ago"; a project's own panel leaves the project out. */
  const activityCaption = (item: Activity, withProject: boolean) => [
    "by" in item ? people[item.by].name : clients[item.client].name,
    withProject ? projects.find((project) => project.id === item.project)?.name : undefined,
    when(item.at),
  ].filter(Boolean).join(" · ");
  const breakdownButton = (id: ReportId, label: string) => (
    <IconButton size="sm" level="tertiary" icon="icon-chevron-right-line" aria-label={label} onClick={() => setPanel({ type: "report", id })} />
  );

  const filtered = statusFilter.length > 0;
  const noRows = filtered || !q
    ? <EmptyState title="No projects match" headingLevel={3} size="sm" icon="icon-search-medium-line" secondaryAction={{ label: "Clear filters", onClick: () => { setStatusFilter([]); statusRef.current?.focus(); } }}>Try another status.</EmptyState>
    : <EmptyState title={\`No results for “\${query.trim()}”\`} headingLevel={3} size="sm" icon="icon-search-medium-line" secondaryAction={{ label: "Clear search", onClick: () => { setQuery(""); searchRef.current?.focus(); } }}>Search by project or client name.</EmptyState>;
  const check = <Icon name="icon-check-line" size="base" decorative />;
  // Desktop: the chips' Popovers. Phone: each chip opens a Bottom Sheet with the same choices.
  const statusChip = { variant: "advanced", size: phone ? "md" : "sm", dropdown: true, selectionMode: "multiple", selected: filtered, selectionCount: statusFilter.length, onClearSelection: () => setStatusFilter([]) } as const;
  const statusLabel = statusFilter.length === 1 ? statusFilter[0] : "Status";

  const columns: TableColumn<Row>[] = [
    { id: "project", header: "Project", sortable: true, cell: (row) => <TableMedia bold media={clientMark(row.client, "sm", true)} caption={clients[row.client].name}>{row.name}</TableMedia> },
    { id: "lead", header: "Lead", width: "200px", sortable: true, cell: (row) => <TableMedia media={personMark(row.lead, "sm")}>{people[row.lead].name}</TableMedia> },
    { id: "due", header: "Due", width: "144px", sortable: true, cell: (row) => <TableText>{formatDay(row.due)}</TableText> },
    { id: "revenue", header: "Revenue", width: "128px", align: "right", sortable: true, cell: (row) => <TableText>{money(row.earned)}</TableText> },
    { id: "status", header: "Status", width: "136px", sortable: true, cell: (row) => <TableBadges><Badge theme={healthTheme[row.health]} background="subtle">{row.health}</Badge></TableBadges> },
  ];

  /* ── The docked Side Panel: notifications, a project or a breakdown ── */
  let sidePanel: ReactNode;
  const opened = panel?.type === "project" ? projects.find((project) => project.id === panel.id) : undefined;
  if (panel?.type === "inbox") {
    sidePanel = (
      <SidePanel type="standard" title="Notifications" open onOpenChange={close}>
        <List aria-label="Notifications">
          {notices.map((notice) => (
            <ListItem key={notice.id} title={notice.title} caption={notice.caption} leading={<DockIcon icon={notice.icon} theme={notice.theme} background="subtle" size="md" />}
              onClick={() => openProject(notice.project)} />
          ))}
        </List>
      </SidePanel>
    );
  } else if (panel?.type === "activity") {
    sidePanel = (
      <SidePanel type="standard" title="Recent activity" open onOpenChange={close}>
        <List aria-label="Recent activity">
          {activity.map((item) => <ListItem key={item.id} title={item.title} caption={activityCaption(item, true)} leading={activityMark(item)} onClick={() => openProject(item.project)} />)}
        </List>
      </SidePanel>
    );
  } else if (opened) {
    const lead = people[opened.lead];
    const used = billedShare(opened);
    const history = activity.filter((item) => item.project === opened.id);
    sidePanel = (
      <SidePanel type="standard" title={opened.name} description={clients[opened.client].name} open onOpenChange={close}
        primaryAction={{ label: "Open project", onClick: () => notInDemo("The project page") }}
        secondaryAction={opened.health === "On track"
          ? { label: "Mark at risk", onClick: () => setHealth(opened, "At risk") }
          : { label: "Mark on track", onClick: () => setHealth(opened, "On track") }}>
        <Stack gap="lg">
          <Stack direction="row" gap="md" justify="between" align="start">
            <Metric size="md" icon={false} label={\`Revenue in \${period.name}\`} value={money(revenueIn(opened, period.months))} />
            <Badge theme={healthTheme[opened.health]} background="subtle">{opened.health}</Badge>
          </Stack>
          {/* The bar turns Warning from 75% of the budget and Negative from 90%. */}
          <ProgressBar theme="status" scale="quota" value={Math.min(used, 100)} label={\`\${percent(used)} of budget billed\`} />
          <DescriptionList divider items={[
            { id: "lead", term: "Lead", description: \`\${lead.name} · \${lead.role}\` },
            { id: "started", term: "Started", description: formatDay(opened.start) },
            { id: "due", term: "Due", description: formatDay(opened.due) },
            { id: "budget", term: "Budget", description: money(opened.budget) },
            { id: "billed", term: "Billed to date", description: money(opened.billed) },
          ]} />
          {history.length ? (
            <Stack gap="xs">
              <Heading level={3}>Recent activity</Heading>
              <List aria-label={\`Recent activity on \${opened.name}\`}>
                {history.map((item) => <ListItem key={item.id} title={item.title} caption={activityCaption(item, false)} leading={activityMark(item)} />)}
              </List>
            </Stack>
          ) : null}
        </Stack>
      </SidePanel>
    );
  } else if (panel?.type === "report") {
    const report = reportOf(panel.id);
    sidePanel = (
      <SidePanel type="standard" size="small" title={report.title} description={report.description} open onOpenChange={close}>
        <Stack gap="lg">
          {panel.id === "hours" ? (
            <StackBarChart key={periodId} initialIndex={activeMonth} height={220} format={hours}
              aria-label={\`Billable hours by team and month, \${chartRange}\`}
              series={teams.map((team) => ({ id: team.id, label: team.label }))}
              data={chartMonths.map((month) => ({ label: month.label, values: month.hours }))} />
          ) : null}
          <DescriptionList divider items={report.items} />
        </Stack>
      </SidePanel>
    );
  }

  /* ── Header parts: the shell mounts one layout at a time, so the desktop header and the TopNavigation share them ── */
  const searchField = (
    <Search ref={searchRef} aria-label="Search projects" placeholder="Search projects" value={query} onValueChange={search}
      // Enter opens the first match. preventDefault keeps the same key press off the modal panel's Close button,
      // which takes focus when the panel opens as a modal (narrow shells).
      onKeyDown={(event) => { if (event.key === "Enter" && rows[0]) { event.preventDefault(); openProject(rows[0].id); } }} />
  );
  const periodChip = phone ? (
    <Chip variant="advanced" size="md" dropdown leading="icon-calendar-line" aria-haspopup="dialog" aria-expanded={sheet === "period"} onClick={() => setSheet("period")}>{period.label}</Chip>
  ) : (
    <Chip variant="advanced" size="md" dropdown leading="icon-calendar-line" popoverLabel="Period"
      popoverItems={periodIds.map((id) => ({ id, label: periods[id].label, selected: id === periodId }))}
      onPopoverSelect={(item) => setPeriodId(item.id as PeriodId)}>{period.label}</Chip>
  );
  const greeting = greetingAt(NOW.getHours());
  const firstName = me.name.split(" ")[0];

  return (
    <AppShell
      pattern="top-bar"
      header={(
        <AppShellHeader
          // The top row: the brand and the pages, then the Search and the utilities (Notifications, the account menu last).
          leading={(
            <Stack direction="row" gap="xl" align="center">
              <Stack direction="row" gap="xs" align="center" width="hug">
                <Avatar size="sm" shape="square" theme="neutral" background="solid" alt="">{workspace.initial}</Avatar>
                <Text as="span" textStyle="Heading/4" wrap={false}>{workspace.name}</Text>
              </Stack>
              {/* Your router goes here: navigate(\`/\${id}\`). */}
              <Tabs variant="subtle" aria-label="Pages" value="overview" items={pages}
                onValueChange={(id) => { if (id !== "overview") notInDemo(pages.find((page) => page.id === id)?.label ?? "This page"); }} />
            </Stack>
          )}
          actions={<>
            <Box width={240}>{searchField}</Box>
            <AppShellAction icon="icon-bell-01-line" aria-label="Notifications" count={unread} aria-expanded={panel?.type === "inbox"} onClick={toggleInbox} />
            <Menu align="end" trigger={<AppShellAccount name={me.name} />} items={accountItems} />
          </>}
          // The Main row: the greeting is the page's one large line, with room around it; the period and the actions beside it.
          main={(
            <Box paddingY="lg">
              <Stack direction="row" gap="md" justify="between" align="end" wrap>
                <Stack gap="xs">
                  <Heading level={1} textStyle="Display/2">{greeting}, <Text as="span" textStyle="Display/2" tone="light">{firstName}</Text></Heading>
                  <Text tone="base">{period.name} · {period.range}</Text>
                </Stack>
                <Stack direction="row" gap="xs" align="center" width="hug" wrap>
                  {periodChip}
                  <Button level="tertiary" startIcon="icon-download-01-line" onClick={exportOverview}>Export</Button>
                  <Button level="primary" startIcon="icon-plus-line" onClick={startProject}>New project</Button>
                </Stack>
              </Stack>
            </Box>
          )}
        />
      )}
      // Mobile layout: the same header as a TopNavigation (a root: the account leads, New project is "+", Export moves to
      // More, the Search sits under a title short enough for 320px) and the pages as the Bottom Navigation.
      topNavigation={(
        <TopNavigation title="Overview" largeTitle={\`Hi, \${firstName}\`} controlBar={searchField}
          leading={<AppShellAccount name={me.name} aria-haspopup="dialog" aria-expanded={phoneSheet === "account"} onClick={() => setPhoneSheet("account")} />}
          trailing={[
            { icon: "icon-plus-line", label: "New project", onClick: startProject },
            { icon: "icon-bell-01-line", label: unread ? \`Notifications, \${unread} new\` : "Notifications", dot: unread > 0, onClick: toggleInbox },
            { icon: "icon-dots-horizontal-line", label: "More actions", onClick: () => setPhoneSheet("actions") },
          ]} />
      )}
      bottomNavigation={(
        <BottomNavigation aria-label={workspace.name} value="overview" showLabels
          onValueChange={(id) => { if (id === "more") setPhoneSheet("pages"); else if (id !== "overview") notInDemo([...pages, ...morePages].find((item) => item.id === id)?.label ?? "This page"); }}
          items={[
            { id: "overview", label: "Overview", icon: "icon-home-03-line", selectedIcon: "icon-home-03-solid" },
            { id: "projects", label: "Projects", icon: "icon-folder-line", selectedIcon: "icon-folder-solid" },
            { id: "clients", label: "Clients", icon: "icon-briefcase-line", selectedIcon: "icon-briefcase-solid" },
            { id: "invoices", label: "Invoices", icon: "icon-receipt-line", selectedIcon: "icon-receipt-solid" },
            { id: "more", label: "More", icon: "icon-dots-horizontal-line" },
          ]} />
      )}
      sidePanel={sidePanel}
    >
      {/* The Body already pads the page margins: the content sits straight in it, no Container. */}
      <MobileOnly>
        <Stack direction="row" gap="sm" align="center" wrap>
          {periodChip}
          <Text as="span" tone="base">{period.range}</Text>
        </Stack>
      </MobileOnly>
      <Stack gap="xl">
        {/* Two halves that sit side by side from 1136px of room and stack below it, the hero first; the second half is two
            columns from 536px. They follow the room, not the window, so an open Side Panel never squeezes them. */}
        <Grid as="section" aria-label="Overview" columns="repeat(auto-fit, minmax(min(100%, 560px), 1fr))" gap="md">
          <Stack gap="md">
            <Card theme="default" as="section" aria-labelledby="dashboard-hero">
              <Stack gap="lg">
                <Stack direction="row" gap="md" justify="between" align="start" wrap>
                  <Stack gap="2xs">
                    <Heading level={2} id="dashboard-hero" textStyle="Body/Extra/Medium">{profitable ? "Profit" : "Revenue"}</Heading>
                    <Stack direction="row" gap="sm" align="center" wrap>
                      <Text as="span" textStyle="Display/1" tabularNumbers>{moneyShort(heroNow)}</Text>
                      <MetricTrend trend={heroTrend.direction} subLabel={heroTrend.subLabel}>{heroTrend.label}</MetricTrend>
                    </Stack>
                    <Text textStyle="Body/Small/Regular" tone="light">{heroNote}</Text>
                  </Stack>
                  <Stack direction="row" gap="xs" align="center" width="hug" wrap>
                    <Segmented aria-label="Measure" value={measure} onValueChange={(id) => setMeasure(id as typeof measure)} options={[{ id: "revenue", label: "Revenue" }, { id: "profit", label: "Profit" }]} />
                    {breakdownButton(profitable ? "margin" : "revenue", profitable ? "Profit margin breakdown" : "Revenue breakdown")}
                  </Stack>
                </Stack>
                {/* One bar in colour: the period's last month. The others are the ground it stands on. */}
                <BarChart key={\`\${periodId}-\${measure}\`} initialIndex={activeMonth} height={phone ? 220 : 280} format={moneyShort}
                  color="var(--zen-color-background-neutral-subtle-default)" activeColor="var(--zen-color-background-support-brand-solid)"
                  aria-label={\`\${profitable ? "Profit" : "Revenue"} per month, \${chartRange}\`}
                  data={chartMonths.map((month) => ({ label: month.label, value: profitable ? month.revenue - month.costs : month.revenue }))} />
              </Stack>
            </Card>

            <Grid columns={1} height="fill">
              <Card theme="default" as="section" aria-labelledby="dashboard-landing">
                <Stack gap="md">
                  <Stack direction="row" gap="sm" justify="between" align="center">
                    <Stack gap="3xs">
                      <Heading level={2} id="dashboard-landing" textStyle="Body/Extra/Medium">Due next</Heading>
                      <Text textStyle="Body/Small/Regular" tone="light">Share of the budget billed</Text>
                    </Stack>
                    <Button level="tertiary" size="sm" onClick={showProjects}>All projects</Button>
                  </Stack>
                  <List aria-labelledby="dashboard-landing">
                    {landing.map((project) => (
                      <ListItem key={project.id} title={project.name} leading={<DockIcon icon={project.icon ?? "icon-folder-line"} theme="neutral" background="solid" size="lg" />}
                        trailing={<Text as="span" textStyle="Heading/4" tabularNumbers>{percent(billedShare(project))}</Text>} onClick={() => openProject(project.id)}>
                        <Stack gap="xs">
                          <Stack direction="row" gap="2xs" align="center" wrap>
                            <Text as="span" textStyle="Body/Base/Bold">{project.name}</Text>
                            <Text as="span" textStyle="Body/Small/Regular" tone="light">{clients[project.client].name} · {formatDay(project.due)}</Text>
                          </Stack>
                          <ProgressBar theme="neutral" value={Math.min(billedShare(project), 100)} aria-label={\`\${project.name}: \${percent(billedShare(project))} of the budget billed\`} />
                        </Stack>
                      </ListItem>
                    ))}
                  </List>
                </Stack>
              </Card>
            </Grid>
          </Stack>

          <Grid columns="repeat(auto-fit, minmax(min(100%, 260px), 1fr))" gap="md">
            <Stack gap="md">
              {/* The one dark card of the page: what waits for a decision. */}
              {overBudget ? (
                <Card theme="solid" color="neutral" as="section" aria-labelledby="dashboard-attention">
                  <Stack gap="xl">
                    <Stack direction="row" gap="sm" justify="between" align="center">
                      <Heading level={2} id="dashboard-attention" textStyle="Body/Extra/Medium">{overBudget.name}</Heading>
                      <Badge theme="inverse" leadingIcon={false}>Over budget</Badge>
                    </Stack>
                    <Stack gap="2xs">
                      <Text as="span" textStyle={phone ? "Heading/1" : "Display/2"} tabularNumbers>{money(overBudget.billed - overBudget.budget)}</Text>
                      <Text textStyle="Body/Small/Regular" tone="light">Billed over a {money(overBudget.budget)} budget. Due {formatDay(overBudget.due)}.</Text>
                    </Stack>
                    <Button level="tertiary" onClick={() => openProject(overBudget.id)}>Review budget</Button>
                  </Stack>
                </Card>
              ) : null}
              <Grid columns={1} height="fill">
                <Card theme="default" as="section" aria-labelledby="dashboard-activity">
                  <Stack gap="xs">
                    <Stack direction="row" gap="sm" justify="between" align="center">
                      <Heading level={2} id="dashboard-activity" textStyle="Body/Extra/Medium">Recent activity</Heading>
                      {activity.length > ACTIVITY_PREVIEW ? (
                        // A section head's Show all is underlined text, not a button (user, 2026-10-13): a Link rendered as a
                        // button element, since it opens the whole list in the Side Panel.
                        <Text as="span" textStyle="Body/Base/Medium">
                          <Link as="button" tone="inherit" aria-expanded={panel?.type === "activity"} onClick={() => setPanel({ type: "activity" })}>Show all</Link>
                        </Text>
                      ) : null}
                    </Stack>
                    <List aria-labelledby="dashboard-activity">
                      {activity.slice(0, ACTIVITY_PREVIEW).map((item) => (
                        <ListItem key={item.id} title={item.title} caption={activityCaption(item, true)} leading={activityMark(item)} onClick={() => openProject(item.project)} />
                      ))}
                    </List>
                  </Stack>
                </Card>
              </Grid>
            </Stack>

            <Stack gap="md">
              {featured?.cover ? <FeaturedProject project={featured} cover={featured.cover} onOpen={() => openProject(featured.id)} /> : null}
              <Grid columns={1} height="fill">
                <Card theme="default" as="section" aria-labelledby="dashboard-hours">
                  <Stack gap="md">
                    <Stack direction="row" gap="sm" justify="between" align="start">
                      <Stack gap="2xs">
                        <Heading level={2} id="dashboard-hours" textStyle="Body/Extra/Medium">Utilization</Heading>
                        <MetricTrend trend={usedTrend.direction} subLabel={usedTrend.subLabel}>{usedTrend.label}</MetricTrend>
                      </Stack>
                      {breakdownButton("hours", "Billable hours by team")}
                    </Stack>
                    <DonutChart key={periodId} size="medium" value={percent(books.utilization)} label="of capacity" format={hours}
                      aria-label={\`Billable hours by team, \${period.name}\`} data={teams.map((team) => ({ id: team.id, label: team.label, value: teamHours(team.id) }))} />
                  </Stack>
                </Card>
              </Grid>
            </Stack>
          </Grid>
        </Grid>

        {/* Its own section, straight on the page: a Table that is not a widget needs no box, and a phone page ends with an
            open list. */}
        <Stack ref={projectsRef} as="section" gap="md" aria-labelledby="dashboard-projects">
          <Stack direction="row" gap="sm" justify="between" align="center" wrap>
            <Stack direction="row" gap="xs" align="center" width="hug" wrap>
              <Heading level={2} textStyle="Heading/4" id="dashboard-projects">Active projects</Heading>
              <BadgeCounter value={active.length} />
              <MetricTrend trend={countTrend.direction} subLabel={countTrend.subLabel}>{countTrend.label}</MetricTrend>
            </Stack>
            <Stack direction="row" gap="xs" align="center" width="hug">
              {phone ? (
                <Chip ref={statusRef} {...statusChip} aria-haspopup="dialog" aria-expanded={sheet === "status"} onClick={() => setSheet("status")}>{statusLabel}</Chip>
              ) : (
                <Chip ref={statusRef} {...statusChip} popoverMultiple popoverLabel="Status" popoverItems={healths.map((health) => ({ id: health, label: health, selected: statusFilter.includes(health) }))}
                  onPopoverSelect={(item) => setStatusFilter((list) => toggle(list, item.id))}>{statusLabel}</Chip>
              )}
              {breakdownButton("projects", "Active projects breakdown")}
            </Stack>
          </Stack>
          {phone ? (
            // Phone: the same projects as a List, the revenue over the status; the row opens the project.
            rows.length ? (
              <List aria-labelledby="dashboard-projects">
                {rows.map((row) => (
                  <ListItem key={row.id} title={row.name} caption={clients[row.client].name} leading={clientMark(row.client, "md")}
                    trailing={(
                      <Stack gap="2xs" align="end">
                        <Text as="span" textStyle="Body/Base/Bold">{money(row.earned)}</Text>
                        <Badge size="sm" theme={healthTheme[row.health]} background="subtle">{row.health}</Badge>
                      </Stack>
                    )}
                    selected={opened?.id === row.id} onClick={() => openProject(row.id)} />
                ))}
              </List>
            ) : noRows
          ) : (
            // The open project's row stays selected while its panel is open.
            <Table aria-labelledby="dashboard-projects" rows={rows} getRowId={(row) => row.id} columns={columns}
              sort={sort} onSortChange={setSort} currentRowId={opened?.id} onRowClick={(row) => openProject(row.id)} empty={noRows} />
          )}
          {rows.length ? (
            <Text textStyle="Body/Small/Regular" tone="base">{plural(rows.length, "project")} · {money(sum(rows.map((row) => row.earned)))} in {period.name}</Text>
          ) : null}
        </Stack>
      </Stack>

      {/* Mobile layout: the account menu, the page's other actions and the rest of the navigation. */}
      <ActionSheet title={me.name} entries={accountItems} open={phoneSheet === "account"} onOpenChange={closePhoneSheet} />
      <ActionSheet title="Studio overview" open={phoneSheet === "actions"} onOpenChange={closePhoneSheet}
        entries={[{ id: "export", label: "Export overview", icon: "icon-download-01-line", onSelect: exportOverview }]} />
      <ActionSheet title="More" open={phoneSheet === "pages"} onOpenChange={closePhoneSheet}
        entries={morePages.map((item) => ({ ...item, onSelect: () => notInDemo(item.label) }))} />

      <ModalForm open={creating} onOpenChange={setCreating} title="New project" description="It starts on track and joins Active projects."
        onSubmit={projectForm.handleSubmit} primaryAction={{ label: "Create project" }} secondaryAction={{ label: "Cancel" }}>
        <InputField label="Project name" placeholder="Loyalty app" autoComplete="off" data-autofocus="" {...projectForm.field("name")} />
        <Grid columns={{ mobile: 1, desktop: 2 }} gap="md" align="start">
          <SelectField label="Client" placeholder="Choose a client" options={(Object.keys(clients) as ClientId[]).map((id) => ({ label: clients[id].name, value: id }))} {...projectForm.selectField("client")} />
          <SelectField label="Lead" placeholder="Choose a lead" options={(Object.keys(people) as PersonId[]).map((id) => ({ label: people[id].name, value: id }))} {...projectForm.selectField("lead")} />
        </Grid>
        <Grid columns={{ mobile: 1, desktop: 2 }} gap="md" align="start">
          <InputField label="Budget" inputMode="decimal" leading="icon-currency-dollar-line" placeholder="48,000" autoComplete="off" {...projectForm.field("budget")} />
          <DateField label="Due date" {...projectForm.dateField("due")} />
        </Grid>
      </ModalForm>

      {/* Phone: one period to pick (the sheet closes on the pick); Status picks keep it open until Show. */}
      <BottomSheet open={sheet === "period"} onOpenChange={(open) => { if (!open) setSheet(null); }} title="Period">
        <List aria-label="Period">
          {periodIds.map((id) => (
            <ListItem key={id} title={periods[id].label} caption={periods[id].range} selected={id === periodId} trailing={id === periodId ? check : undefined}
              onClick={() => { setPeriodId(id); setSheet(null); }} />
          ))}
        </List>
      </BottomSheet>
      <BottomSheet open={sheet === "status"} onOpenChange={(open) => { if (!open) setSheet(null); }} title="Status" primaryAction={{ label: \`Show \${plural(rows.length, "project")}\` }}>
        <List aria-label="Status">
          {healths.map((health) => {
            const on = statusFilter.includes(health);
            return <ListItem key={health} title={health} selected={on} trailing={on ? check : undefined} onClick={() => setStatusFilter((list) => toggle(list, health))} />;
          })}
        </List>
      </BottomSheet>
    </AppShell>
  );
}
`,Fa=new Date(2026,8,30,15,20),Ia=700,La={studio:{name:`Đìzai Studio`,initial:`Đ`,theme:`violet`,about:`Client and studio work at Đìzai Studio.`},labs:{name:`Đìzai Labs`,initial:`L`,theme:`teal`,about:`Experiments and internal tools at Đìzai Labs.`}},Ra=Object.keys(La),za=`alex`,Ba={alex:{name:`Alex Duong`,theme:`blue`,photo:tt},bao:{name:`Bao Nguyen`,theme:`green`},chi:{name:`Chi Tran`,theme:`pink`},duy:{name:`Duy Le`,theme:`teal`},em:{name:`Em Pham`,theme:`orange`},gia:{name:`Gia Pham`,theme:`indigo`},hana:{name:`Hana Kim`,theme:`plum`},minhanh:{name:`Minh Anh Vo`,theme:`violet`}},Va=[`Active`,`On hold`,`Completed`],Ha={Active:`blue`,"On hold":`yellow`,Completed:`green`},Ua={product:{label:`Product design`,icon:`icon-monitor-01-line`,theme:`blue`},website:{label:`Website`,icon:`icon-globe-01-line`,theme:`teal`},brand:{label:`Brand`,icon:`icon-palette-line`,theme:`pink`},system:{label:`Design system`,icon:`icon-layers-three-01-line`,theme:`violet`},research:{label:`Research`,icon:`icon-compass-line`,theme:`orange`}},Wa=[`Internal`,`Lotus Coffee Co.`,`Saigon Bloom`,`Mekong Travel`,`Ledgerly`,`Hanoi Metro`,`Studio Marin`],Ga={studio:[{id:`lotus-rewards`,name:`Lotus Coffee rewards app`,kind:`product`,client:`Lotus Coffee Co.`,lead:`alex`,status:`Active`,due:`2026-10-23`,updated:`2026-09-30T14:52`},{id:`saigon-bloom-brand`,name:`Saigon Bloom brand refresh`,kind:`brand`,client:`Saigon Bloom`,lead:`bao`,status:`Active`,due:`2026-10-09`,updated:`2026-09-30T13:05`},{id:`mekong-booking`,name:`Mekong Travel booking flow`,kind:`product`,client:`Mekong Travel`,lead:`chi`,status:`Active`,due:`2026-11-06`,updated:`2026-09-30T11:40`},{id:`ledgerly-system`,name:`Ledgerly design system`,kind:`system`,client:`Ledgerly`,lead:`minhanh`,status:`Active`,due:`2026-10-30`,updated:`2026-09-29T17:48`},{id:`hanoi-metro-kiosk`,name:`Hanoi Metro ticket kiosk`,kind:`product`,client:`Hanoi Metro`,lead:`duy`,status:`On hold`,due:`2026-12-11`,updated:`2026-09-28T10:30`},{id:`accessibility-audit`,name:`Q3 accessibility audit`,kind:`research`,client:`Internal`,lead:`em`,status:`Completed`,due:`2026-09-25`,updated:`2026-09-25T11:00`},{id:`careers-site`,name:`Đìzai careers site`,kind:`website`,client:`Internal`,lead:`gia`,status:`On hold`,due:`2027-01-15`,updated:`2026-09-24T15:02`},{id:`marin-website`,name:`Studio Marin website`,kind:`website`,client:`Studio Marin`,lead:`hana`,status:`Completed`,due:`2026-09-18`,updated:`2026-09-18T16:20`}],labs:[]},Ka=[{id:`labs-invite`,from:`bao`,title:`Bao Nguyen invited you`,caption:`Đìzai Labs workspace · 9:05 am`,workspace:`labs`},{id:`pitch`,from:`chi`,title:`Chi Tran added you to a project`,caption:`Saigon Bloom pitch · Yesterday at 4:12 pm`,workspace:`studio`,project:{id:`saigon-bloom-pitch`,name:`Saigon Bloom pitch`}},{id:`kiosk`,from:`duy`,title:`Duy Le put a project on hold`,caption:`Hanoi Metro ticket kiosk · Monday at 10:30 am`,workspace:`studio`,project:{id:`hanoi-metro-kiosk`,name:`Hanoi Metro ticket kiosk`}}],qa=[{items:[{id:`home`,label:`Home`,icon:`icon-home-03-line`},{id:`projects`,label:`Projects`,icon:`icon-folder-line`},{id:`clients`,label:`Clients`,icon:`icon-briefcase-line`},{id:`reports`,label:`Reports`,icon:`icon-bar-chart-01-line`},{id:`settings`,label:`Settings`,icon:`icon-settings-01-line`}]}],Ja=[{id:`home`,label:`Home`,icon:`icon-home-03-line`,selectedIcon:`icon-home-03-solid`},{id:`projects`,label:`Projects`,icon:`icon-folder-line`,selectedIcon:`icon-folder-solid`},{id:`clients`,label:`Clients`,icon:`icon-briefcase-line`,selectedIcon:`icon-briefcase-solid`},{id:`reports`,label:`Reports`,icon:`icon-bar-chart-square-01-line`,selectedIcon:`icon-bar-chart-square-01-solid`},{id:`settings`,label:`Settings`,icon:`icon-settings-01-line`,selectedIcon:`icon-settings-01-solid`}],Ya=e=>{let t=e.split(` `);return`${t[0][0]}${t.length>1?t.at(-1)[0]:``}`.toUpperCase()},Xa=e=>e===za?`${Ba[e].name} (you)`:Ba[e].name,Za=(e,t)=>(0,Y.jsx)(L,{size:t,theme:Ba[e].theme,background:`subtle`,src:Ba[e].photo,alt:``,children:Ya(Ba[e].name)}),Qa=e=>{let[t,n,r]=e.split(`-`).map(Number);return new Date(t,n-1,r).toLocaleDateString(`en-US`,{month:`short`,day:`numeric`,year:`numeric`})},$a=e=>e.toLocaleTimeString(`en-US`,{hour:`numeric`,minute:`2-digit`}).toLowerCase(),eo=e=>new Date(e.getFullYear(),e.getMonth(),e.getDate()).getTime();function to(e){let t=new Date(e),n=Math.floor((Fa.getTime()-t.getTime())/6e4);if(n<1)return`Just now`;if(n<60)return`${n===1?`1 minute`:`${n} minutes`} ago`;let r=Math.round((eo(Fa)-eo(t))/864e5);return r===0?$a(t):r===1?`Yesterday at ${$a(t)}`:r<7?`${t.toLocaleDateString(`en-US`,{weekday:`long`})} at ${$a(t)}`:t.getFullYear()===Fa.getFullYear()?`${t.toLocaleDateString(`en-US`,{month:`short`,day:`numeric`})} at ${$a(t)}`:t.toLocaleDateString(`en-US`,{month:`short`,day:`numeric`,year:`numeric`})}var no=e=>`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}T${String(e.getHours()).padStart(2,`0`)}:${String(e.getMinutes()).padStart(2,`0`)}`,ro=(e,t)=>e.includes(t)?e.filter(e=>e!==t):[...e,t],io=(e,t)=>(0,Y.jsx)(_e,{icon:Ua[e].icon,theme:Ua[e].theme,background:`subtle`,size:t}),ao=(e,t=`md`)=>(0,Y.jsx)(Ve,{size:t,theme:Ha[e],background:`subtle`,children:e});function oo({children:e}){return Ne()?.layout===`mobile`?(0,Y.jsx)(j,{tone:`base`,children:e}):null}var so={lead:`200px`,status:`128px`,due:`136px`},co=[{id:`project`,header:`Project`,cell:e=>(0,Y.jsx)(fe,{bold:!0,caption:e.client,media:io(e.kind,`sm`),children:e.name})},{id:`lead`,header:`Lead`,width:so.lead,cell:e=>(0,Y.jsx)(fe,{bold:!1,media:Za(e.lead,`xs`),children:Xa(e.lead)})},{id:`status`,header:`Status`,width:so.status,cell:e=>(0,Y.jsx)(te,{children:ao(e.status)})},{id:`due`,header:`Due date`,width:so.due,cell:e=>(0,Y.jsx)(g,{children:e.due?Qa(e.due):(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(j,{as:`span`,"aria-hidden":`true`,children:`—`}),(0,Y.jsx)(ye,{children:`No due date`})]})})}],lo=[`1`,`2`,`3`,`4`,`5`],uo=[{id:`project`,header:`Project`,cell:()=>(0,Y.jsxs)(M,{direction:`row`,gap:`sm`,align:`center`,children:[(0,Y.jsx)(B,{shape:`round`,size:`sm`}),(0,Y.jsx)(A,{lines:2})]})},{id:`lead`,header:`Lead`,width:so.lead,cell:()=>(0,Y.jsxs)(M,{direction:`row`,gap:`sm`,align:`center`,children:[(0,Y.jsx)(B,{shape:`round`,size:`xs`}),(0,Y.jsx)(A,{lines:1})]})},{id:`status`,header:`Status`,width:so.status,cell:()=>(0,Y.jsx)(B,{shape:`pill`,size:`xs`})},{id:`due`,header:`Due date`,width:so.due,cell:()=>(0,Y.jsx)(A,{lines:1})}];function fo(){let{toast:e,dismiss:t}=re(),n=we()?.breakpoint===`mobile`,[r,c]=(0,J.useState)(`studio`),[l,u]=(0,J.useState)(Ga),[d,m]=(0,J.useState)({status:`loading`,failNext:!0}),[g,_]=(0,J.useState)(null),[v,te]=(0,J.useState)(``),[y,ne]=(0,J.useState)([]),[b,w]=(0,J.useState)([]),[T,E]=(0,J.useState)(null),[D,O]=(0,J.useState)(Ka.length),[ae,j]=(0,J.useState)(!1),[se,ce]=(0,J.useState)(null),[N,ue]=(0,J.useState)(!1),P=(0,J.useRef)(null),F=(0,J.useRef)(!1);(0,J.useEffect)(()=>{F.current&&P.current&&(F.current=!1,P.current.focus())}),(0,J.useEffect)(()=>{if(d.status!==`loading`)return;let e=window.setTimeout(()=>m(e=>({status:e.failNext?`failed`:`ready`,failNext:!1})),Ia);return()=>window.clearTimeout(e)},[d.status,r]);let fe=l[r],pe=(0,J.useMemo)(()=>Object.keys(Ba).filter(e=>fe.some(t=>t.lead===e)),[fe]),me=(0,J.useMemo)(()=>{let e=v.trim().toLowerCase();return fe.filter(t=>(!e||t.name.toLowerCase().includes(e)||t.client.toLowerCase().includes(e))&&(!y.length||y.includes(t.status))&&(!b.length||b.includes(t.lead))).sort((e,t)=>t.updated.localeCompare(e.updated))},[fe,v,y,b]),R=d.status===`ready`&&fe.length===0,z=T?.kind===`project`?fe.find(e=>e.id===T.id):void 0,he=t=>e({title:`${t} isn't part of this demo`}),V=()=>{te(``),ne([]),w([])},_e=()=>{F.current=!0,m({status:`loading`,failNext:!1})},ve=()=>{_(null),E(null)},be=()=>{F.current=!0,ve()},xe=e=>{_(null),E({kind:`project`,id:e})},U=e=>{e!==r&&(c(e),_(null),E(null),V(),m({status:`loading`,failNext:!1}))},Te=e=>{U(e.workspace),e.project&&l[e.workspace].some(t=>t.id===e.project?.id)?xe(e.project.id):(E(null),_(e.project?e.project.name:null))},Ee=de({initialValues:{name:``,client:`Internal`,kind:`product`,lead:za},validate:e=>{let t=e.name.trim();return{name:t?fe.some(e=>e.name.toLowerCase()===t.toLowerCase())?`${La[r].name} already has a project called “${t}”`:void 0:`Enter a project name, like Rewards app redesign`}},onSubmit:(n,{reset:i})=>{let a={id:`${r}-${Date.now()}`,name:n.name.trim(),kind:n.kind,client:n.client,lead:n.lead,status:`Active`,due:null,updated:no(Fa)};fe.length||(F.current=!0),u(e=>({...e,[r]:[a,...e[r]]})),j(!1),i();let o=e({title:`Project created`,children:a.name,action:{label:`View`,onClick:()=>{t(o),xe(a.id)}}})}}),G=()=>{Ee.reset(),j(!0)},De={status:{label:`Status`,options:Va.map(e=>({id:e,label:e})),values:y,setValues:ne},lead:{label:`Lead`,options:pe.map(e=>({id:e,label:Ba[e].name})),values:b,setValues:w}},K=e=>{let{label:t,options:r,values:a,setValues:o}=De[e],s={variant:`advanced`,size:`md`,dropdown:!0,selectionMode:`multiple`,selected:a.length>0,selectionCount:a.length,onClearSelection:()=>o([])},c=a.length===1?r.find(e=>e.id===a[0])?.label:t;return n?(0,Y.jsx)(i,{...s,"aria-haspopup":`dialog`,"aria-expanded":se===e,onClick:()=>ce(e),children:c},e):(0,Y.jsx)(i,{...s,popoverMultiple:!0,popoverLabel:t,popoverItems:r.map(e=>({...e,selected:a.includes(e.id)})),onPopoverSelect:e=>o(ro(a,e.id)),children:c},e)},Oe=se?De[se]:null,ke=y.length>0||b.length>0,Ae,je=(0,Y.jsxs)(H,{columns:{mobile:1,desktop:`minmax(0, 240px) 1fr`},gap:`sm`,align:`center`,children:[(0,Y.jsx)(Ke,{ref:P,"aria-label":`Search projects`,placeholder:`Search projects`,value:v,onValueChange:te}),(0,Y.jsxs)(M,{direction:`row`,gap:`xs`,align:`center`,wrap:!0,children:[K(`status`),K(`lead`),y.length>0&&b.length>0?(0,Y.jsx)(f,{level:`tertiary`,onClick:()=>{ne([]),w([])},children:`Clear all`}):null]})]});if(g!==null)Ae=(0,Y.jsxs)(oe,{headingLevel:2,icon:`icon-link-broken-01-line`,title:`Project not found`,primaryAction:{label:`View all projects`,onClick:be},children:[g,` may have been deleted, or you no longer have access to it.`]});else if(d.status===`loading`)Ae=(0,Y.jsxs)(M,{gap:`md`,children:[je,(0,Y.jsxs)(M,{"aria-busy":`true`,children:[(0,Y.jsx)(ye,{role:`status`,children:`Loading projects`}),n?(0,Y.jsx)(q,{"aria-label":`Projects`,children:lo.map(e=>(0,Y.jsx)(s,{title:(0,Y.jsx)(A,{lines:1}),caption:(0,Y.jsx)(A,{lines:1}),leading:(0,Y.jsx)(B,{shape:`round`,size:`md`})},e))}):(0,Y.jsx)(o,{"aria-label":`Projects`,rows:lo,getRowId:e=>e,columns:uo})]})]});else if(d.status===`failed`)Ae=(0,Y.jsx)(ge,{maxWidth:1440,children:(0,Y.jsx)(Se,{theme:`negative`,title:`Couldn't load projects`,action:{label:`Try again`,onClick:_e},children:`The server didn't respond in time. Your projects are safe.`})});else if(R)Ae=(0,Y.jsx)(oe,{headingLevel:2,icon:`icon-folder-plus-line`,title:`No projects yet`,primaryAction:{label:`Create project`,onClick:G},children:`Create a project to plan the work, share files and track due dates in one place.`});else{let e=ke||!v.trim()?(0,Y.jsx)(oe,{headingLevel:2,icon:`icon-search-medium-line`,title:`No projects match`,secondaryAction:{label:`Clear filters`,onClick:()=>{F.current=!0,V()}},children:v.trim()?`Try another search, status or lead.`:`Try another status or lead.`}):(0,Y.jsx)(oe,{headingLevel:2,icon:`icon-search-medium-line`,title:`No results for “${v.trim()}”`,secondaryAction:{label:`Clear search`,onClick:()=>{F.current=!0,te(``)}},children:`Search by project or client name.`});Ae=(0,Y.jsxs)(M,{gap:`md`,children:[je,n?me.length?(0,Y.jsx)(q,{"aria-label":`Projects`,children:me.map(e=>(0,Y.jsx)(s,{title:e.name,caption:e.client,leading:io(e.kind,`md`),trailing:ao(e.status,`sm`),selected:z?.id===e.id,onClick:()=>xe(e.id)},e.id))}):e:(0,Y.jsx)(o,{"aria-label":`Projects`,rows:me,getRowId:e=>e.id,columns:co,currentRowId:z?.id,onRowClick:e=>xe(e.id),empty:e})]})}let Ne=g===null&&!R,Pe=()=>{O(0),E(e=>e?.kind===`inbox`?null:{kind:`inbox`})},Fe=(e,t)=>{e===`projects`?ve():he(t)},Ie=[...Ne?[{icon:`icon-plus-line`,label:`New project`,onClick:G}]:[],{icon:`icon-bell-01-line`,label:D?`Notifications, ${D} new`:`Notifications`,dot:D>0,onClick:Pe}];return(0,Y.jsxs)(C,{sidebar:(0,Y.jsx)(Le,{variant:`workspace`,workspaceItems:Ra.map(e=>({id:e,label:La[e].name,selected:e===r,icon:(0,Y.jsx)(L,{size:`md`,shape:`square`,theme:La[e].theme,background:`solid`,alt:``,children:La[e].initial})})),sections:qa,selectedId:`projects`,onItemClick:e=>{Ra.includes(e.id)?U(e.id):Fe(e.id,e.label)}}),header:(0,Y.jsx)(a,{leading:g===null?void 0:(0,Y.jsx)(h,{master:!1,items:[{id:`projects`,label:`Projects`},{id:`missing`,label:`Project not found`}],onNavigate:(e,t)=>{t.preventDefault(),be()}}),actions:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(Ze,{icon:`icon-bell-01-line`,"aria-label":`Notifications`,count:D,"aria-expanded":T?.kind===`inbox`,onClick:Pe}),(0,Y.jsx)(S,{align:`end`,trigger:(0,Y.jsx)(le,{name:Ba[za].name,src:tt}),items:[{id:`profile`,label:`Profile`,icon:`icon-user-circle-line`,onSelect:()=>he(`Profile`)},{type:`separator`},{id:`sign-out`,label:`Sign out`,icon:`icon-log-out-01-line`,onSelect:()=>he(`Signing out`)}]})]}),main:(0,Y.jsx)(I,{title:`Projects`,description:La[r].about,actions:Ne?(0,Y.jsx)(f,{level:`primary`,startIcon:`icon-plus-line`,onClick:G,children:`New project`}):void 0})}),topNavigation:g===null?(0,Y.jsx)(k,{title:`Projects`,largeTitle:`Projects`,trailing:Ie,leading:(0,Y.jsx)(le,{name:Ba[za].name,src:tt,"aria-haspopup":`dialog`,"aria-expanded":N,onClick:()=>ue(!0)})}):(0,Y.jsx)(k,{type:`compact-alt`,title:`Projects`,leading:{icon:`icon-chevron-left-line-medium`,label:`Back`,onClick:be}}),bottomNavigation:g===null?(0,Y.jsx)(x,{"aria-label":La[r].name,items:Ja,value:`projects`,showLabels:!0,onValueChange:e=>Fe(e,Ja.find(t=>t.id===e)?.label??e)}):void 0,sidePanel:T?.kind===`inbox`?(0,Y.jsx)(Ce,{type:`standard`,title:`Notifications`,open:!0,onOpenChange:e=>{e||E(null)},children:(0,Y.jsx)(ge,{paddingY:`sm`,children:(0,Y.jsx)(q,{"aria-label":`Notifications`,children:Ka.map(e=>(0,Y.jsx)(s,{title:e.title,caption:e.caption,leading:Za(e.from,`md`),onClick:()=>Te(e)},e.id))})})},`inbox`):z?(0,Y.jsx)(Ce,{type:`standard`,title:z.name,description:z.client,open:!0,onOpenChange:e=>{e||E(null)},children:(0,Y.jsx)(Je,{items:[{term:`Status`,description:ao(z.status)},{term:`Type`,description:Ua[z.kind].label},{term:`Lead`,description:Xa(z.lead)},{term:`Due date`,description:z.due?Qa(z.due):`No due date`},{term:`Updated`,description:to(z.updated)}]})},`project`):void 0,children:[(0,Y.jsxs)(M,{gap:`md`,children:[(0,Y.jsx)(oo,{children:La[r].about}),Ae]}),(0,Y.jsxs)(Me,{open:ae,onOpenChange:j,title:`New project`,onSubmit:Ee.handleSubmit,description:`Everyone in ${La[r].name} can see it.`,primaryAction:{label:`Create project`},secondaryAction:{label:`Cancel`},children:[(0,Y.jsx)(p,{label:`Project name`,placeholder:`Rewards app redesign`,autoComplete:`off`,"data-autofocus":``,...Ee.field(`name`)}),(0,Y.jsx)(ee,{label:`Client`,options:Wa.map(e=>({label:e,value:e})),...Ee.selectField(`client`)}),(0,Y.jsx)(ee,{label:`Type`,options:Object.keys(Ua).map(e=>({label:Ua[e].label,value:e})),...Ee.selectField(`kind`)}),(0,Y.jsx)(ee,{label:`Lead`,options:Object.keys(Ba).map(e=>({label:Xa(e),value:e})),...Ee.selectField(`lead`)})]}),(0,Y.jsx)(ie,{open:Oe!==null,onOpenChange:e=>{e||ce(null)},title:Oe?.label??`Filter`,primaryAction:{label:`Show ${W(me.length,`project`)}`},children:Oe?(0,Y.jsx)(q,{"aria-label":Oe.label,children:Oe.options.map(e=>{let t=Oe.values.includes(e.id);return(0,Y.jsx)(s,{title:e.label,selected:t,trailing:t?(0,Y.jsx)(Re,{name:`icon-check-line`,size:`base`,decorative:!0}):void 0,onClick:()=>Oe.setValues(ro(Oe.values,e.id))},e.id)})}):null}),(0,Y.jsx)(ie,{type:`action`,title:Ba[za].name,open:N,onOpenChange:ue,items:[...Ra.filter(e=>e!==r).map(e=>({id:e,label:`Switch to ${La[e].name}`,icon:(0,Y.jsx)(L,{size:`xs`,shape:`square`,theme:La[e].theme,background:`solid`,alt:``,children:La[e].initial})})),{id:`profile`,label:`Profile`,icon:`icon-user-circle-line`},{id:`sign-out`,label:`Sign out`,icon:`icon-log-out-01-line`}],onSelect:e=>{Ra.includes(e.id)?U(e.id):he(e.id===`profile`?`Profile`:`Signing out`)}})]})}var po=`/**
 * Template: empty and error states (the Projects page of a workspace). Copy it into your app, then replace the sample
 * data, the request and the handlers. Render it inside your app's <ZenProvider>. Uses only @zen-ds/react
 * components, no custom CSS.
 *
 * - Loading: skeleton rows stand in for the table and a status announces it. In this demo the very first request
 *   fails, so the page opens on its error: a Negative InlineMessage whose Try again loads the projects.
 * - Filtered to nothing: Search and the Status and Lead chips narrow the table (on a phone the chips open Bottom
 *   Sheets); when nothing matches, its Empty State offers Clear filters (or Clear search).
 * - First use: the workspace switcher at the top of the Sidebar (on a phone, in the account sheet; or Bao's invite in
 *   Notifications) opens Đìzai Labs, which has no projects yet. Create project opens a validated ModalForm and the new
 *   project fills the table.
 * - Not found: a notification links to a project that was deleted since; the page says so and leads back to the list.
 * - A row opens its project in a Side Panel and stays selected while it is open; Notifications open in a Side Panel too.
 * - A button that replaces its own view (Try again, Clear filters, View all projects) hands focus to the list's Search.
 * - The frame is AppShell's Sidebar pattern: the header's top row holds the trail and the utilities (Notifications, the
 *   account menu) and its Main row the PageHeader. Under 1024px it draws the mobile pattern from the same parts: a
 *   TopNavigation (the account, New project as "+", Notifications with a dot; Back on Not found) and the Sidebar's rows
 *   as a BottomNavigation.
 */
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import {
  AppShell,
  AppShellAccount,
  AppShellAction,
  AppShellHeader,
  Avatar,
  Badge,
  BottomSheet,
  BottomNavigation,
  Box,
  Breadcrumbs,
  Button,
  Chip,
  DescriptionList,
  DockIcon,
  EmptyState,
  Grid,
  Icon,
  InlineMessage,
  InputField,
  List,
  ListItem,
  Menu,
  ModalForm,
  PageHeader,
  Search,
  SelectField,
  SidePanel,
  Sidebar,
  SkeletonShape,
  SkeletonText,
  Stack,
  Table,
  TableBadges,
  TableMedia,
  TableText,
  Text,
  TopNavigation,
  VisuallyHidden,
  plural,
  useAppShell,
  useFormState,
  useToast,
  useZen,
  type AvatarTheme,
  type BadgeTheme,
  type BottomNavigationItem,
  type DockIconTheme,
  type IconName,
  type SidebarSection,
  type TableColumn,
  type TopNavigationAction,
} from "@zen-ds/react";
import alexPhoto from "./hr/assets/account-photo.jpg";

/* ── Sample data: replace with your own ─────────────────────────────── */
/** "Now" for the sample timestamps: Wednesday, Sep 30, 2026 at 3:20 pm. */
const NOW = new Date(2026, 8, 30, 15, 20);
/** How long the sample request takes before it answers. */
const REQUEST_TIME = 700;

type WorkspaceId = "studio" | "labs";
const workspaces: Record<WorkspaceId, { name: string; initial: string; theme: AvatarTheme; about: string }> = {
  studio: { name: "Đìzai Studio", initial: "Đ", theme: "violet", about: "Client and studio work at Đìzai Studio." },
  labs: { name: "Đìzai Labs", initial: "L", theme: "teal", about: "Experiments and internal tools at Đìzai Labs." },
};
const workspaceIds = Object.keys(workspaces) as WorkspaceId[];

type Person = { name: string; theme: AvatarTheme; photo?: string };
/** The signed-in user: Alex Duong, Design Lead. */
const ME = "alex";
const people: Record<string, Person> = {
  alex: { name: "Alex Duong", theme: "blue", photo: alexPhoto },
  bao: { name: "Bao Nguyen", theme: "green" },
  chi: { name: "Chi Tran", theme: "pink" },
  duy: { name: "Duy Le", theme: "teal" },
  em: { name: "Em Pham", theme: "orange" },
  gia: { name: "Gia Pham", theme: "indigo" },
  hana: { name: "Hana Kim", theme: "plum" },
  minhanh: { name: "Minh Anh Vo", theme: "violet" },
};

type Status = "Active" | "On hold" | "Completed";
const statuses: Status[] = ["Active", "On hold", "Completed"];
const statusTheme: Record<Status, BadgeTheme> = { Active: "blue", "On hold": "yellow", Completed: "green" };

type Kind = "product" | "website" | "brand" | "system" | "research";
const kinds: Record<Kind, { label: string; icon: IconName; theme: DockIconTheme }> = {
  product: { label: "Product design", icon: "icon-monitor-01-line", theme: "blue" },
  website: { label: "Website", icon: "icon-globe-01-line", theme: "teal" },
  brand: { label: "Brand", icon: "icon-palette-line", theme: "pink" },
  system: { label: "Design system", icon: "icon-layers-three-01-line", theme: "violet" },
  research: { label: "Research", icon: "icon-compass-line", theme: "orange" },
};
const clients = ["Internal", "Lotus Coffee Co.", "Saigon Bloom", "Mekong Travel", "Ledgerly", "Hanoi Metro", "Studio Marin"];

/** Due dates are calendar days; \`updated\` is a local timestamp. */
type Project = { id: string; name: string; kind: Kind; client: string; lead: string; status: Status; due: string | null; updated: string };
const seed: Record<WorkspaceId, Project[]> = {
  studio: [
    { id: "lotus-rewards", name: "Lotus Coffee rewards app", kind: "product", client: "Lotus Coffee Co.", lead: "alex", status: "Active", due: "2026-10-23", updated: "2026-09-30T14:52" },
    { id: "saigon-bloom-brand", name: "Saigon Bloom brand refresh", kind: "brand", client: "Saigon Bloom", lead: "bao", status: "Active", due: "2026-10-09", updated: "2026-09-30T13:05" },
    { id: "mekong-booking", name: "Mekong Travel booking flow", kind: "product", client: "Mekong Travel", lead: "chi", status: "Active", due: "2026-11-06", updated: "2026-09-30T11:40" },
    { id: "ledgerly-system", name: "Ledgerly design system", kind: "system", client: "Ledgerly", lead: "minhanh", status: "Active", due: "2026-10-30", updated: "2026-09-29T17:48" },
    { id: "hanoi-metro-kiosk", name: "Hanoi Metro ticket kiosk", kind: "product", client: "Hanoi Metro", lead: "duy", status: "On hold", due: "2026-12-11", updated: "2026-09-28T10:30" },
    { id: "accessibility-audit", name: "Q3 accessibility audit", kind: "research", client: "Internal", lead: "em", status: "Completed", due: "2026-09-25", updated: "2026-09-25T11:00" },
    { id: "careers-site", name: "Đìzai careers site", kind: "website", client: "Internal", lead: "gia", status: "On hold", due: "2027-01-15", updated: "2026-09-24T15:02" },
    { id: "marin-website", name: "Studio Marin website", kind: "website", client: "Studio Marin", lead: "hana", status: "Completed", due: "2026-09-18", updated: "2026-09-18T16:20" },
  ],
  // Created this morning: nothing in it yet.
  labs: [],
};

/** Each notification links somewhere; the Saigon Bloom pitch was deleted after Chi shared it. */
type Notice = { id: string; from: string; title: string; caption: string; workspace: WorkspaceId; project?: { id: string; name: string } };
const notices: Notice[] = [
  { id: "labs-invite", from: "bao", title: "Bao Nguyen invited you", caption: "Đìzai Labs workspace · 9:05 am", workspace: "labs" },
  { id: "pitch", from: "chi", title: "Chi Tran added you to a project", caption: "Saigon Bloom pitch · Yesterday at 4:12 pm", workspace: "studio", project: { id: "saigon-bloom-pitch", name: "Saigon Bloom pitch" } },
  { id: "kiosk", from: "duy", title: "Duy Le put a project on hold", caption: "Hanoi Metro ticket kiosk · Monday at 10:30 am", workspace: "studio", project: { id: "hanoi-metro-kiosk", name: "Hanoi Metro ticket kiosk" } },
];

const nav: SidebarSection[] = [
  { items: [
    { id: "home", label: "Home", icon: "icon-home-03-line" },
    { id: "projects", label: "Projects", icon: "icon-folder-line" },
    { id: "clients", label: "Clients", icon: "icon-briefcase-line" },
    { id: "reports", label: "Reports", icon: "icon-bar-chart-01-line" },
    { id: "settings", label: "Settings", icon: "icon-settings-01-line" },
  ] },
];
/** The same five rows on a phone: line icons, the current one solid. */
const tabs: BottomNavigationItem[] = [
  { id: "home", label: "Home", icon: "icon-home-03-line", selectedIcon: "icon-home-03-solid" },
  { id: "projects", label: "Projects", icon: "icon-folder-line", selectedIcon: "icon-folder-solid" },
  { id: "clients", label: "Clients", icon: "icon-briefcase-line", selectedIcon: "icon-briefcase-solid" },
  { id: "reports", label: "Reports", icon: "icon-bar-chart-square-01-line", selectedIcon: "icon-bar-chart-square-01-solid" },
  { id: "settings", label: "Settings", icon: "icon-settings-01-line", selectedIcon: "icon-settings-01-solid" },
];

/* ── Helpers ─────────────────────────────────────────────────────────── */
/** Avatar text: two initials ("Minh Anh Vo" → "MV"). */
const initials = (name: string) => { const parts = name.split(" "); return \`\${parts[0][0]}\${parts.length > 1 ? parts.at(-1)![0] : ""}\`.toUpperCase(); };
const leadName = (id: string) => (id === ME ? \`\${people[id].name} (you)\` : people[id].name);
const personAvatar = (id: string, size: "xs" | "md") => (
  <Avatar size={size} theme={people[id].theme} background="subtle" src={people[id].photo} alt="">{initials(people[id].name)}</Avatar>
);
/** "2026-10-23" → "Oct 23, 2026". */
const formatDate = (day: string) => {
  const [year, month, date] = day.split("-").map(Number);
  return new Date(year, month - 1, date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
};
/** Timestamps follow one ladder: Just now · 13 minutes ago · 10:30 am · Yesterday at 10:30 am · Friday at 10:30 am ·
 * Sep 14 at 10:30 am · Dec 18, 2025. */
const clock = (date: Date) => date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }).toLowerCase();
const dayStart = (date: Date) => new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
function whenUpdated(iso: string) {
  const date = new Date(iso);
  const minutes = Math.floor((NOW.getTime() - date.getTime()) / 60000);
  if (minutes < 1) return "Just now";
  if (minutes < 60) return \`\${minutes === 1 ? "1 minute" : \`\${minutes} minutes\`} ago\`;
  const days = Math.round((dayStart(NOW) - dayStart(date)) / 86400000);
  if (days === 0) return clock(date);
  if (days === 1) return \`Yesterday at \${clock(date)}\`;
  if (days < 7) return \`\${date.toLocaleDateString("en-US", { weekday: "long" })} at \${clock(date)}\`;
  if (date.getFullYear() === NOW.getFullYear()) return \`\${date.toLocaleDateString("en-US", { month: "short", day: "numeric" })} at \${clock(date)}\`;
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}
/** A local timestamp for "now", in the same shape as the sample data. */
const stamp = (date: Date) => \`\${date.getFullYear()}-\${String(date.getMonth() + 1).padStart(2, "0")}-\${String(date.getDate()).padStart(2, "0")}T\${String(date.getHours()).padStart(2, "0")}:\${String(date.getMinutes()).padStart(2, "0")}\`;

const toggle = (list: string[], value: string) => (list.includes(value) ? list.filter((item) => item !== value) : [...list, value]);
/** A project's type as a Dock Icon: Small in the table, Medium in the phone list. */
const kindIcon = (kind: Kind, size: "sm" | "md") => <DockIcon icon={kinds[kind].icon} theme={kinds[kind].theme} background="subtle" size={size} />;
/** Medium in the table; Small beside a phone row's title, so the project name keeps its room. */
const statusBadge = (status: Status, size: "sm" | "md" = "md") => <Badge size={size} theme={statusTheme[status]} background="subtle">{status}</Badge>;
/** The PageHeader's description where the shell draws its mobile pattern: the TopNavigation shows the title only, so the
 * description opens the page instead. */
function MobileIntro({ children }: { children: ReactNode }) {
  return useAppShell()?.layout === "mobile" ? <Text tone="base">{children}</Text> : null;
}

/* ── Table columns (most recently updated first); the loading rows mirror them, so the table keeps its shape ── */
const columnWidths = { lead: "200px", status: "128px", due: "136px" };
const columns: TableColumn<Project>[] = [
  { id: "project", header: "Project", cell: (row) => (
    <TableMedia bold caption={row.client} media={kindIcon(row.kind, "sm")}>{row.name}</TableMedia>
  ) },
  { id: "lead", header: "Lead", width: columnWidths.lead, cell: (row) => <TableMedia bold={false} media={personAvatar(row.lead, "xs")}>{leadName(row.lead)}</TableMedia> },
  { id: "status", header: "Status", width: columnWidths.status, cell: (row) => <TableBadges>{statusBadge(row.status)}</TableBadges> },
  { id: "due", header: "Due date", width: columnWidths.due, cell: (row) => (
    <TableText>{row.due ? formatDate(row.due) : <><Text as="span" aria-hidden="true">—</Text><VisuallyHidden>No due date</VisuallyHidden></>}</TableText>
  ) },
];
const loadingRows = ["1", "2", "3", "4", "5"];
const loadingColumns: TableColumn<string>[] = [
  { id: "project", header: "Project", cell: () => <Stack direction="row" gap="sm" align="center"><SkeletonShape shape="round" size="sm" /><SkeletonText lines={2} /></Stack> },
  { id: "lead", header: "Lead", width: columnWidths.lead, cell: () => <Stack direction="row" gap="sm" align="center"><SkeletonShape shape="round" size="xs" /><SkeletonText lines={1} /></Stack> },
  { id: "status", header: "Status", width: columnWidths.status, cell: () => <SkeletonShape shape="pill" size="xs" /> },
  { id: "due", header: "Due date", width: columnWidths.due, cell: () => <SkeletonText lines={1} /> },
];

type Request = { status: "loading" | "failed" | "ready"; failNext: boolean };
type Panel = { kind: "inbox" } | { kind: "project"; id: string } | null;

export function EmptyErrorTemplate() {
  const { toast, dismiss } = useToast();
  // Phones list the projects (List + ListItem, status trailing) instead of a table that would scroll sideways; the
  // project's Side Panel shows its lead and due date.
  const phone = useZen()?.breakpoint === "mobile";
  const [workspace, setWorkspace] = useState<WorkspaceId>("studio");
  const [projects, setProjects] = useState(seed);
  // In this demo the very first request fails, so the page opens on its error state; Try again and every later
  // request succeed.
  const [request, setRequest] = useState<Request>({ status: "loading", failNext: true });
  /** The name a stale link pointed to, while the page shows Not found. */
  const [missing, setMissing] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string[]>([]);
  const [leadFilter, setLeadFilter] = useState<string[]>([]);
  const [panel, setPanel] = useState<Panel>(null);
  const [unread, setUnread] = useState(notices.length);
  const [creating, setCreating] = useState(false);
  /** The phone's filter sheet. */
  const [sheet, setSheet] = useState<"status" | "lead" | null>(null);
  /** The phone's account sheet, which the TopNavigation's avatar opens (the desktop account menu and workspace switcher). */
  const [accountOpen, setAccountOpen] = useState(false);
  // A button that replaces the view it sits in (Try again, Clear filters, View all projects) sets this, and focus moves
  // to the list's search field once the list shows, instead of falling back to the page.
  const searchRef = useRef<HTMLInputElement>(null);
  const focusSearch = useRef(false);
  useEffect(() => {
    if (!focusSearch.current || !searchRef.current) return;
    focusSearch.current = false;
    searchRef.current.focus();
  });

  // Your request goes here, e.g. fetch(\`/api/workspaces/\${workspace}/projects\`); the sample only waits a moment.
  useEffect(() => {
    if (request.status !== "loading") return;
    const timer = window.setTimeout(() => setRequest((current) => ({ status: current.failNext ? "failed" : "ready", failNext: false })), REQUEST_TIME);
    return () => window.clearTimeout(timer);
  }, [request.status, workspace]);

  const all = projects[workspace];
  const leads = useMemo(() => Object.keys(people).filter((id) => all.some((project) => project.lead === id)), [all]);
  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return all
      .filter((project) => (!q || project.name.toLowerCase().includes(q) || project.client.toLowerCase().includes(q))
        && (!statusFilter.length || statusFilter.includes(project.status))
        && (!leadFilter.length || leadFilter.includes(project.lead)))
      .sort((a, b) => b.updated.localeCompare(a.updated));
  }, [all, query, statusFilter, leadFilter]);
  const firstUse = request.status === "ready" && all.length === 0;
  const peek = panel?.kind === "project" ? all.find((project) => project.id === panel.id) : undefined;

  /* ── Actions ── */
  const notInDemo = (label: string) => toast({ title: \`\${label} isn't part of this demo\` });
  const clearFilters = () => { setQuery(""); setStatusFilter([]); setLeadFilter([]); };
  const retry = () => { focusSearch.current = true; setRequest({ status: "loading", failNext: false }); };
  const showList = () => { setMissing(null); setPanel(null); };
  /** Not found's View all projects and its breadcrumb: the list replaces the page they sit on. */
  const backToList = () => { focusSearch.current = true; showList(); };
  const openProject = (id: string) => { setMissing(null); setPanel({ kind: "project", id }); };
  /** Another workspace means another request: the page starts again from its loading state. */
  const switchWorkspace = (id: WorkspaceId) => {
    if (id === workspace) return;
    setWorkspace(id);
    setMissing(null);
    setPanel(null);
    clearFilters();
    setRequest({ status: "loading", failNext: false });
  };
  /** A notification opens what it links to, as a link from an email would; a project that no longer exists shows Not found. */
  const openNotice = (notice: Notice) => {
    switchWorkspace(notice.workspace);
    if (notice.project && projects[notice.workspace].some((project) => project.id === notice.project?.id)) openProject(notice.project.id);
    else {
      setPanel(null);
      setMissing(notice.project ? notice.project.name : null);
    }
  };

  const form = useFormState({
    initialValues: { name: "", client: "Internal", kind: "product", lead: ME },
    validate: (values) => {
      const name = values.name.trim();
      return {
        name: !name ? "Enter a project name, like Rewards app redesign"
          : all.some((project) => project.name.toLowerCase() === name.toLowerCase()) ? \`\${workspaces[workspace].name} already has a project called “\${name}”\`
          : undefined,
      };
    },
    onSubmit: (values, { reset }) => {
      const project: Project = { id: \`\${workspace}-\${Date.now()}\`, name: values.name.trim(), kind: values.kind as Kind, client: values.client, lead: values.lead, status: "Active", due: null, updated: stamp(NOW) };
      // The first project replaces the empty state whose Create project opened the form.
      if (!all.length) focusSearch.current = true;
      setProjects((current) => ({ ...current, [workspace]: [project, ...current[workspace]] }));
      setCreating(false);
      reset();
      const id = toast({ title: "Project created", children: project.name, action: { label: "View", onClick: () => { dismiss(id); openProject(project.id); } } });
    },
  });
  const startCreate = () => { form.reset(); setCreating(true); };

  /* ── Filters: Chip popovers on a desktop; on a phone each chip opens a Bottom Sheet with the same choices ── */
  const filters = {
    status: { label: "Status", options: statuses.map((status) => ({ id: status, label: status })), values: statusFilter, setValues: setStatusFilter },
    lead: { label: "Lead", options: leads.map((id) => ({ id, label: people[id].name })), values: leadFilter, setValues: setLeadFilter },
  };
  const filterChip = (id: keyof typeof filters) => {
    const { label, options, values, setValues } = filters[id];
    const shared = { variant: "advanced", size: "md", dropdown: true, selectionMode: "multiple", selected: values.length > 0, selectionCount: values.length, onClearSelection: () => setValues([]) } as const;
    const chipLabel = values.length === 1 ? options.find((option) => option.id === values[0])?.label : label;
    return phone
      ? <Chip key={id} {...shared} aria-haspopup="dialog" aria-expanded={sheet === id} onClick={() => setSheet(id)}>{chipLabel}</Chip>
      : (
        <Chip key={id} {...shared} popoverMultiple popoverLabel={label} popoverItems={options.map((option) => ({ ...option, selected: values.includes(option.id) }))}
          onPopoverSelect={(item) => setValues(toggle(values, item.id))}>{chipLabel}</Chip>
      );
  };
  const sheetFilter = sheet ? filters[sheet] : null;
  const filtered = statusFilter.length > 0 || leadFilter.length > 0;

  /* ── The region under the page header: one state at a time ── */
  let content;
  // Search fills its column; the filter chips (and Clear all, once both are on) share the rest. It shows while the
  // projects load too, so the rows stay where they are when the skeleton rows give way to the loaded ones.
  const toolbar = (
    <Grid columns={{ mobile: 1, desktop: "minmax(0, 240px) 1fr" }} gap="sm" align="center">
      <Search ref={searchRef} aria-label="Search projects" placeholder="Search projects" value={query} onValueChange={setQuery} />
      <Stack direction="row" gap="xs" align="center" wrap>
        {filterChip("status")}
        {filterChip("lead")}
        {statusFilter.length > 0 && leadFilter.length > 0 ? <Button level="tertiary" onClick={() => { setStatusFilter([]); setLeadFilter([]); }}>Clear all</Button> : null}
      </Stack>
    </Grid>
  );
  if (missing !== null) {
    content = (
      <EmptyState headingLevel={2} icon="icon-link-broken-01-line" title="Project not found" primaryAction={{ label: "View all projects", onClick: backToList }}>
        {missing} may have been deleted, or you no longer have access to it.
      </EmptyState>
    );
  } else if (request.status === "loading") {
    content = (
      <Stack gap="md">
        {toolbar}
        <Stack aria-busy="true">
          <VisuallyHidden role="status">Loading projects</VisuallyHidden>
          {phone ? (
            <List aria-label="Projects">
              {loadingRows.map((row) => <ListItem key={row} title={<SkeletonText lines={1} />} caption={<SkeletonText lines={1} />} leading={<SkeletonShape shape="round" size="md" />} />)}
            </List>
          ) : <Table aria-label="Projects" rows={loadingRows} getRowId={(row) => row} columns={loadingColumns} />}
        </Stack>
      </Stack>
    );
  } else if (request.status === "failed") {
    content = (
      // Side content stops at xl (1440px) on the full-width page (backlog batch 6b).
      <Box maxWidth={1440}>
        <InlineMessage theme="negative" title="Couldn't load projects" action={{ label: "Try again", onClick: retry }}>
          The server didn't respond in time. Your projects are safe.
        </InlineMessage>
      </Box>
    );
  } else if (firstUse) {
    content = (
      <EmptyState headingLevel={2} icon="icon-folder-plus-line" title="No projects yet" primaryAction={{ label: "Create project", onClick: startCreate }}>
        Create a project to plan the work, share files and track due dates in one place.
      </EmptyState>
    );
  } else {
    const noMatch = filtered || !query.trim()
      ? <EmptyState headingLevel={2} icon="icon-search-medium-line" title="No projects match" secondaryAction={{ label: "Clear filters", onClick: () => { focusSearch.current = true; clearFilters(); } }}>{query.trim() ? "Try another search, status or lead." : "Try another status or lead."}</EmptyState>
      : <EmptyState headingLevel={2} icon="icon-search-medium-line" title={\`No results for “\${query.trim()}”\`} secondaryAction={{ label: "Clear search", onClick: () => { focusSearch.current = true; setQuery(""); } }}>Search by project or client name.</EmptyState>;
    content = (
      <Stack gap="md">
        {toolbar}
        {/* The open project's row stays selected while its panel shows. */}
        {!phone ? <Table aria-label="Projects" rows={shown} getRowId={(row) => row.id} columns={columns} currentRowId={peek?.id} onRowClick={(row) => openProject(row.id)} empty={noMatch} />
          : shown.length ? (
            <List aria-label="Projects">
              {shown.map((project) => (
                <ListItem key={project.id} title={project.name} caption={project.client} leading={kindIcon(project.kind, "md")} trailing={statusBadge(project.status, "sm")}
                  selected={peek?.id === project.id} onClick={() => openProject(project.id)} />
              ))}
            </List>
          ) : noMatch}
      </Stack>
    );
  }

  // One Primary per page: first use and Not found carry their own next step.
  const canCreate = missing === null && !firstUse;
  const toggleInbox = () => { setUnread(0); setPanel((current) => (current?.kind === "inbox" ? null : { kind: "inbox" })); };
  // Your router goes here: navigate(\`/\${id}\`). The Sidebar and the phone's tab bar lead to the same places.
  const go = (id: string, label: string) => { if (id === "projects") showList(); else notInDemo(label); };
  // The phone bar's actions, in Figma's order: the page's Primary as "+", then Notifications (its count becomes a dot).
  const phoneActions: TopNavigationAction[] = [
    ...(canCreate ? [{ icon: "icon-plus-line", label: "New project", onClick: startCreate } satisfies TopNavigationAction] : []),
    { icon: "icon-bell-01-line", label: unread ? \`Notifications, \${unread} new\` : "Notifications", dot: unread > 0, onClick: toggleInbox },
  ];

  return (
    <AppShell
      sidebar={(
        <Sidebar
          variant="workspace"
          workspaceItems={workspaceIds.map((id) => ({ id, label: workspaces[id].name, selected: id === workspace,
            icon: <Avatar size="md" shape="square" theme={workspaces[id].theme} background="solid" alt="">{workspaces[id].initial}</Avatar> }))}
          sections={nav}
          selectedId="projects"
          onItemClick={(item) => {
            if (workspaceIds.includes(item.id as WorkspaceId)) switchWorkspace(item.id as WorkspaceId);
            else go(item.id, item.label);
          }}
        />
      )}
      header={(
        <AppShellHeader
          // The top row: Not found's trail back to the list (the workspace Sidebar has no collapse toggle), then the
          // utilities only: Notifications with its unread count, the account menu last.
          leading={missing !== null
            ? <Breadcrumbs master={false} items={[{ id: "projects", label: "Projects" }, { id: "missing", label: "Project not found" }]} onNavigate={(_item, event) => { event.preventDefault(); backToList(); }} />
            : undefined}
          actions={<>
            <AppShellAction icon="icon-bell-01-line" aria-label="Notifications" count={unread} aria-expanded={panel?.kind === "inbox"} onClick={toggleInbox} />
            <Menu align="end" trigger={<AppShellAccount name={people[ME].name} src={alexPhoto} />} items={[
              { id: "profile", label: "Profile", icon: "icon-user-circle-line", onSelect: () => notInDemo("Profile") },
              { type: "separator" },
              { id: "sign-out", label: "Sign out", icon: "icon-log-out-01-line", onSelect: () => notInDemo("Signing out") },
            ]} />
          </>}
          // The Main row: the page's own header and its one Primary.
          main={(
            <PageHeader title="Projects" description={workspaces[workspace].about}
              actions={canCreate ? <Button level="primary" startIcon="icon-plus-line" onClick={startCreate}>New project</Button> : undefined} />
          )}
        />
      )}
      // Under 1024px the same parts as a phone screen. The list is a root: the account leads, the large title is the h1
      // and the Sidebar's rows are the tab bar. Not found is a child: Back to the list, no tab bar.
      topNavigation={missing !== null
        ? <TopNavigation type="compact-alt" title="Projects" leading={{ icon: "icon-chevron-left-line-medium", label: "Back", onClick: backToList }} />
        : (
          <TopNavigation title="Projects" largeTitle="Projects" trailing={phoneActions}
            leading={<AppShellAccount name={people[ME].name} src={alexPhoto} aria-haspopup="dialog" aria-expanded={accountOpen} onClick={() => setAccountOpen(true)} />} />
        )}
      bottomNavigation={missing !== null ? undefined : (
        <BottomNavigation aria-label={workspaces[workspace].name} items={tabs} value="projects" showLabels
          onValueChange={(id) => go(id, tabs.find((tab) => tab.id === id)?.label ?? id)} />
      )}
      // Keyed by kind: a notification that opens a project mounts a new panel, which takes focus as a modal panel does.
      sidePanel={panel?.kind === "inbox" ? (
        <SidePanel key="inbox" type="standard" title="Notifications" open onOpenChange={(open) => { if (!open) setPanel(null); }}>
          {/* The panel body scrolls with no top padding: sm above and below holds the first and last row's fill. */}
          <Box paddingY="sm">
            <List aria-label="Notifications">
              {notices.map((notice) => (
                <ListItem key={notice.id} title={notice.title} caption={notice.caption} leading={personAvatar(notice.from, "md")} onClick={() => openNotice(notice)} />
              ))}
            </List>
          </Box>
        </SidePanel>
      ) : peek ? (
        <SidePanel key="project" type="standard" title={peek.name} description={peek.client} open onOpenChange={(open) => { if (!open) setPanel(null); }}>
          <DescriptionList items={[
            { term: "Status", description: statusBadge(peek.status) },
            { term: "Type", description: kinds[peek.kind].label },
            { term: "Lead", description: leadName(peek.lead) },
            { term: "Due date", description: peek.due ? formatDate(peek.due) : "No due date" },
            { term: "Updated", description: whenUpdated(peek.updated) },
          ]} />
        </SidePanel>
      ) : undefined}
    >
      {/* The Body pads the page margins; the region under the header shows one state at a time. */}
      <Stack gap="md">
        <MobileIntro>{workspaces[workspace].about}</MobileIntro>
        {content}
      </Stack>

      <ModalForm open={creating} onOpenChange={setCreating} title="New project" onSubmit={form.handleSubmit}
        description={\`Everyone in \${workspaces[workspace].name} can see it.\`}
        primaryAction={{ label: "Create project" }} secondaryAction={{ label: "Cancel" }}>
        <InputField label="Project name" placeholder="Rewards app redesign" autoComplete="off" data-autofocus="" {...form.field("name")} />
        <SelectField label="Client" options={clients.map((client) => ({ label: client, value: client }))} {...form.selectField("client")} />
        <SelectField label="Type" options={(Object.keys(kinds) as Kind[]).map((kind) => ({ label: kinds[kind].label, value: kind }))} {...form.selectField("kind")} />
        <SelectField label="Lead" options={Object.keys(people).map((id) => ({ label: leadName(id), value: id }))} {...form.selectField("lead")} />
      </ModalForm>

      {/* Phone filters: several choices can be on, so picking keeps the sheet open; Show closes it. */}
      <BottomSheet open={sheetFilter !== null} onOpenChange={(open) => { if (!open) setSheet(null); }} title={sheetFilter?.label ?? "Filter"}
        primaryAction={{ label: \`Show \${plural(shown.length, "project")}\` }}>
        {sheetFilter ? (
          <List aria-label={sheetFilter.label}>
            {sheetFilter.options.map((option) => {
              const selected = sheetFilter.values.includes(option.id);
              return <ListItem key={option.id} title={option.label} selected={selected} trailing={selected ? <Icon name="icon-check-line" size="base" decorative /> : undefined}
                onClick={() => sheetFilter.setValues(toggle(sheetFilter.values, option.id))} />;
            })}
          </List>
        ) : null}
      </BottomSheet>

      {/* Phone account sheet: the Sidebar's workspace switcher as a command, then the desktop account menu. */}
      <BottomSheet type="action" title={people[ME].name} open={accountOpen} onOpenChange={setAccountOpen}
        items={[
          ...workspaceIds.filter((id) => id !== workspace).map((id) => ({ id, label: \`Switch to \${workspaces[id].name}\`,
            icon: <Avatar size="xs" shape="square" theme={workspaces[id].theme} background="solid" alt="">{workspaces[id].initial}</Avatar> })),
          { id: "profile", label: "Profile", icon: "icon-user-circle-line" },
          { id: "sign-out", label: "Sign out", icon: "icon-log-out-01-line" },
        ]}
        onSelect={(item) => {
          if (workspaceIds.includes(item.id as WorkspaceId)) switchWorkspace(item.id as WorkspaceId);
          else notInDemo(item.id === "profile" ? "Profile" : "Signing out");
        }} />
    </AppShell>
  );
}
`,mo=`2026-09-30T10:45`,ho=new Date(mo),go=10,_o=.08,vo=100,yo=6,bo=(e,t)=>`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1 1"><linearGradient id="g" x2="1" y2="1"><stop stop-color="${e}"/><stop offset="1" stop-color="${t}"/></linearGradient><rect width="1" height="1" fill="url(#g)"/></svg>`)}`,xo={dusk:{name:`Dusk gradient print`,detail:`40 × 50 cm · Matte`,price:64,picture:bo(`hsl(18 90% 72%)`,`hsl(268 45% 42%)`)},sea:{name:`Sea glass print`,detail:`30 × 40 cm · Matte`,price:42,picture:bo(`hsl(172 50% 78%)`,`hsl(205 60% 40%)`)},meadow:{name:`Meadow print`,detail:`21 × 30 cm · Gloss`,price:28,picture:bo(`hsl(88 45% 75%)`,`hsl(140 40% 32%)`)},saffron:{name:`Saffron print`,detail:`30 × 40 cm · Matte`,price:42,picture:bo(`hsl(48 95% 72%)`,`hsl(22 85% 52%)`)},lotus:{name:`Lotus pond print`,detail:`40 × 50 cm · Gloss`,price:64,picture:bo(`hsl(335 70% 82%)`,`hsl(165 35% 38%)`)},monsoon:{name:`Monsoon print`,detail:`50 × 70 cm · Matte`,price:86,picture:bo(`hsl(205 25% 78%)`,`hsl(225 35% 30%)`)},terracotta:{name:`Terracotta print`,detail:`30 × 40 cm · Matte`,price:42,picture:bo(`hsl(24 70% 70%)`,`hsl(8 55% 38%)`)},night:{name:`Night market print`,detail:`40 × 50 cm · Matte`,price:64,picture:bo(`hsl(265 55% 55%)`,`hsl(330 65% 32%)`)},mist:{name:`Ha Long mist print`,detail:`50 × 70 cm · Matte`,price:86,picture:bo(`hsl(185 30% 88%)`,`hsl(200 30% 48%)`)}},So=[`Processing`,`Shipped`,`Delivered`,`Cancelled`],Co={Processing:`yellow`,Shipped:`blue`,Delivered:`green`,Cancelled:`neutral`},wo=[{id:`1058`,placed:`2026-09-30T10:32`,status:`Processing`,items:[{print:`saffron`,qty:1},{print:`meadow`,qty:1}]},{id:`1057`,placed:`2026-09-29T16:15`,status:`Processing`,items:[{print:`night`,qty:1}]},{id:`1054`,placed:`2026-09-27T09:12`,status:`Shipped`,shipped:`2026-09-28T14:05`,arriving:`2026-10-02T18:00`,tracking:`GHN 8364 2917 4502`,items:[{print:`dusk`,qty:1},{print:`sea`,qty:2},{print:`meadow`,qty:1}]},{id:`1051`,placed:`2026-09-24T20:48`,status:`Shipped`,shipped:`2026-09-26T10:20`,arriving:`2026-10-01T18:00`,tracking:`GHN 8351 0466 2318`,items:[{print:`lotus`,qty:2}]},{id:`1047`,placed:`2026-09-14T11:30`,status:`Delivered`,delivered:`2026-09-18T15:40`,items:[{print:`monsoon`,qty:1}]},{id:`1043`,placed:`2026-09-02T08:05`,status:`Delivered`,delivered:`2026-09-05T11:10`,items:[{print:`terracotta`,qty:1},{print:`saffron`,qty:1}]},{id:`1040`,placed:`2026-08-21T19:40`,status:`Cancelled`,cancelled:`2026-08-21T20:02`,items:[{print:`mist`,qty:1}]},{id:`1036`,placed:`2026-08-03T13:10`,status:`Delivered`,delivered:`2026-08-07T16:25`,items:[{print:`sea`,qty:1}]},{id:`1031`,placed:`2026-07-12T10:00`,status:`Delivered`,delivered:`2026-07-16T09:30`,items:[{print:`dusk`,qty:2}]},{id:`1027`,placed:`2026-06-18T15:22`,status:`Delivered`,delivered:`2026-06-22T14:00`,items:[{print:`meadow`,qty:3}]},{id:`1022`,placed:`2026-05-02T09:45`,status:`Delivered`,delivered:`2026-05-06T17:15`,items:[{print:`night`,qty:1},{print:`monsoon`,qty:1}]},{id:`1016`,placed:`2026-03-08T17:05`,status:`Cancelled`,cancelled:`2026-03-09T08:40`,items:[{print:`lotus`,qty:1}]},{id:`1011`,placed:`2026-01-15T12:00`,status:`Delivered`,delivered:`2026-01-20T10:05`,items:[{print:`terracotta`,qty:2}]},{id:`1004`,placed:`2025-12-20T18:30`,status:`Delivered`,delivered:`2025-12-24T13:45`,items:[{print:`saffron`,qty:1},{print:`sea`,qty:1},{print:`dusk`,qty:1}]},{id:`1001`,placed:`2025-11-28T10:15`,status:`Delivered`,delivered:`2025-12-02T15:30`,items:[{print:`mist`,qty:2}]}],To=[{id:`shop`,label:`Shop`,icon:`icon-shopping-bag-02-line`,selectedIcon:`icon-shopping-bag-02-solid`},{id:`saved`,label:`Saved`,icon:`icon-heart-line`,selectedIcon:`icon-heart-solid`},{id:`orders`,label:`Orders`,icon:`icon-package-line`,selectedIcon:`icon-package-solid`},{id:`account`,label:`Account`,icon:`icon-user-circle-line`,selectedIcon:`icon-user-circle-solid`}],Eo=e=>new Date(ho.getFullYear(),ho.getMonth()-e,ho.getDate()),Do=[{id:`any`,label:`Any time`,includes:()=>!0},{id:`30-days`,label:`Last 30 days`,includes:e=>ho.getTime()-e.getTime()<=2592e6},{id:`3-months`,label:`Last 3 months`,includes:e=>e>=Eo(3)},{id:`2026`,label:`2026`,includes:e=>e.getFullYear()===2026},{id:`2025`,label:`2025`,includes:e=>e.getFullYear()===2025}],Oo=e=>e.toLocaleString(`en-US`,{style:`currency`,currency:`USD`}),ko=e=>e.toLocaleTimeString(`en-US`,{hour:`numeric`,minute:`2-digit`}).toLowerCase(),Ao=e=>new Date(e.getFullYear(),e.getMonth(),e.getDate()).getTime(),jo=e=>new Date(e).toLocaleDateString(`en-US`,{month:`short`,day:`numeric`,year:`numeric`});function Mo(e){let t=new Date(e),n=Math.floor((ho.getTime()-t.getTime())/6e4);if(n<1)return`Just now`;if(n<60)return`${W(n,`minute`)} ago`;let r=Math.round((Ao(ho)-Ao(t))/864e5);return r===0?ko(t):r===1?`Yesterday at ${ko(t)}`:r<7?`${t.toLocaleDateString(`en-US`,{weekday:`long`})} at ${ko(t)}`:t.getFullYear()===ho.getFullYear()?`${t.toLocaleDateString(`en-US`,{month:`short`,day:`numeric`})} at ${ko(t)}`:jo(e)}function No(e){let t=e.items.reduce((e,t)=>e+t.qty,0),n=e.items.reduce((e,t)=>e+t.qty*xo[t.print].price,0),r=n>=vo?0:yo,i=Math.round(n*_o*100)/100;return{count:t,subtotal:n,shipping:r,tax:i,total:n+r+i}}var Po=e=>(0,Y.jsx)(Ve,{size:`sm`,theme:Co[e],background:`subtle`,children:e});function Fo(e){let[t,n]=(0,J.useState)();return(0,J.useLayoutEffect)(()=>{for(let t=e.current?.parentElement;t;t=t.parentElement)if(/(auto|scroll)/.test(getComputedStyle(t).overflowY)){n({current:t});return}n(`window`)},[e]),t}function Io(){let{toast:e,dismiss:t}=re(),[n,r]=(0,J.useState)(wo),[a,o]=(0,J.useState)(``),[c,l]=(0,J.useState)(`all`),[u,d]=(0,J.useState)(`any`),[p,m]=(0,J.useState)(go),[h,g]=(0,J.useState)(null),[_,v]=(0,J.useState)(null),ee=(0,J.useRef)(null),te=(0,J.useRef)(null),y=(0,J.useRef)(null),ne=Fo(ee),b=a.trim().toLowerCase().replace(/^#/,``),S=Do.find(e=>e.id===u)??Do[0],w=n.filter(e=>(c===`all`||e.status===c)&&S.includes(new Date(e.placed))&&(!b||e.id.includes(b)||e.items.some(e=>xo[e.print].name.toLowerCase().includes(b)))),T=n.find(e=>e.id===_),E=b?`No results for “${a.trim()}”`:`No orders match`,D=e=>{o(e),m(go)},O=e=>{l(e),m(go)},ae=e=>{d(e),m(go),g(null)},A=()=>{l(`all`),d(`any`),m(go)},se=()=>{D(``),te.current?.focus()},ce=()=>{A(),te.current?.focus()},le=()=>{let e=ne===`window`?window:ne?.current;if(!e)return;let t=!1,n=()=>{t||(t=!0,requestAnimationFrame(()=>te.current?.focus({preventScroll:!0})))};e.addEventListener(`scrollend`,n,{once:!0}),window.setTimeout(n,600),e.scrollTo({top:0,behavior:`smooth`})},N=()=>{let e=p;(0,rt.flushSync)(()=>m(e+go)),y.current?.children[e]?.querySelector(`button`)?.focus()},ue=e=>{v(e),g(`order`)},de=e=>y.current?.querySelector(`[data-order="${e}"] button`)?.focus(),P=e=>r(t=>t.map(t=>t.id===e.id?e:t)),F=n=>{P({id:n.id,placed:n.placed,items:n.items,status:`Cancelled`,cancelled:mo}),g(null);let r=e({title:`Order #${n.id} cancelled`,action:{label:`Undo`,onClick:()=>{(0,rt.flushSync)(()=>P(n)),t(r),de(n.id)}}})},I=i=>{let a=String(Math.max(...n.map(e=>Number(e.id)))+1);r(e=>[{id:a,placed:mo,status:`Processing`,items:i.items},...e]),g(null);let o=e({title:`Order #${a} placed`,action:{label:`View`,onClick:()=>{ue(a),t(o)}}})},fe=async t=>{try{await navigator.clipboard.writeText(t),e({title:`Tracking number copied`})}catch{e({title:`Couldn't copy the tracking number`})}};return(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(C,{ref:ee,topNavigation:(0,Y.jsx)(k,{scrollRef:ne,title:`Orders`,largeTitle:`Orders`,controlBar:(0,Y.jsx)(Ke,{ref:te,"aria-label":`Search orders`,placeholder:`Search orders`,value:a,onValueChange:D}),searchAction:{label:`Search orders`,onClick:le}}),bottomNavigation:(0,Y.jsx)(x,{items:To,value:`orders`,showLabels:!0,onValueChange:t=>{t!==`orders`&&e({title:`${To.find(e=>e.id===t)?.label??t} isn't part of this demo`})}}),children:(0,Y.jsxs)(M,{gap:`none`,children:[(0,Y.jsxs)(M,{direction:`row`,gap:`xs`,paddingX:`margin-comfortable`,paddingY:`xs`,role:`group`,"aria-label":`Filter orders`,style:{overflowX:`auto`,scrollbarWidth:`none`,marginInline:`calc(-1 * var(--zen-margin-comfortable, 20px))`},children:[(0,Y.jsx)(i,{variant:`advanced`,size:`medium`,dropdown:!0,"aria-haspopup":`dialog`,"aria-expanded":h===`date`,popoverOpen:h===`date`,selected:u!==`any`,onClick:()=>g(`date`),onClearSelection:u===`any`?void 0:()=>ae(`any`),children:u===`any`?`Date`:S.label}),[`all`,...So].map(e=>(0,Y.jsx)(i,{variant:`normal`,size:`medium`,level:`primary`,selected:c===e,onClick:()=>O(e),children:e===`all`?`All`:e},e))]}),(0,Y.jsx)(M,{role:`status`,children:w.length?(0,Y.jsx)(j,{textStyle:`Body/Small/Regular`,tone:`base`,children:W(w.length,`order`)}):(0,Y.jsx)(ye,{children:E})}),w.length?(0,Y.jsxs)(M,{paddingY:`xs`,gap:`lg`,align:`stretch`,children:[(0,Y.jsx)(q,{ref:y,"aria-label":`Orders`,children:w.slice(0,p).map(e=>{let{count:t,total:n}=No(e),r=xo[e.items[0].print];return(0,Y.jsx)(s,{"data-order":e.id,title:`Order #${e.id}`,caption:(0,Y.jsxs)(Y.Fragment,{children:[`${W(t,`print`)} · ${Oo(n)}`,(0,Y.jsx)(`br`,{}),Mo(e.placed)]}),leading:(0,Y.jsx)(Ae,{src:r.picture,alt:r.name}),trailing:Po(e.status),selected:h===`order`&&_===e.id,onClick:()=>ue(e.id)},e.id)})}),w.length>p?(0,Y.jsx)(f,{level:`tertiary`,size:`md`,onClick:N,children:`Load more orders`}):null]}):(0,Y.jsx)(M,{paddingY:`xl`,children:b?(0,Y.jsx)(oe,{headingLevel:2,icon:`icon-search-medium-line`,title:E,secondaryAction:{label:`Clear search`,onClick:se},children:`Try an order number or a print name.`}):(0,Y.jsx)(oe,{headingLevel:2,icon:`icon-search-medium-line`,title:E,secondaryAction:{label:`Clear filters`,onClick:ce},children:`Try another status or date.`})})]})}),(0,Y.jsx)(ie,{title:`Date placed`,open:h===`date`,onOpenChange:e=>{e||g(null)},children:(0,Y.jsx)(q,{"aria-label":`Date placed`,children:Do.map(e=>(0,Y.jsx)(s,{title:e.label,selected:e.id===u,onClick:()=>ae(e.id),trailing:e.id===u?(0,Y.jsx)(Re,{name:`icon-check-line`,size:`base`,decorative:!0}):void 0},e.id))})}),T?(0,Y.jsx)(Lo,{order:T,open:h===`order`,onOpenChange:e=>{e||(g(null),de(T.id))},onCancel:F,onOrderAgain:I,onCopyTracking:fe}):null]})}function Lo({order:e,open:t,onOpenChange:n,onCancel:r,onOrderAgain:i,onCopyTracking:a}){let{count:o,subtotal:c,shipping:u,tax:d,total:f}=No(e),p=e.status===`Shipped`?[{id:`shipped`,term:`Shipped`,description:Mo(e.shipped)},{id:`arriving`,term:`Arriving`,description:jo(e.arriving)},{id:`tracking`,term:`Tracking number`,description:e.tracking,action:(0,Y.jsx)(l,{appearance:`flat`,level:`primary`,size:`sm`,icon:`icon-copy-line`,"aria-label":`Copy tracking number`,onClick:()=>void a(e.tracking)})}]:e.status===`Delivered`?[{id:`delivered`,term:`Delivered`,description:Mo(e.delivered)}]:e.status===`Cancelled`?[{id:`cancelled`,term:`Cancelled`,description:Mo(e.cancelled)}]:[];return(0,Y.jsxs)(ie,{title:`Order #${e.id}`,open:t,onOpenChange:n,primaryAction:e.status===`Processing`?{label:`Cancel order`,level:`danger-subtle`,onClick:()=>r(e)}:e.status===`Shipped`?void 0:{label:`Order again`,onClick:()=>i(e)},children:[(0,Y.jsx)(Je,{items:[{id:`status`,term:`Status`,description:Po(e.status)},{id:`placed`,term:`Placed`,description:Mo(e.placed)},...p]}),(0,Y.jsxs)(M,{gap:`xs`,children:[(0,Y.jsx)(V,{level:3,textStyle:`Body/Small/Bold`,tone:`light`,children:`Prints`}),(0,Y.jsx)(q,{"aria-label":`Prints in order #${e.id}`,children:e.items.map(e=>{let t=xo[e.print];return(0,Y.jsx)(s,{title:t.name,caption:`${t.detail} · Qty ${e.qty}`,leading:(0,Y.jsx)(Ae,{src:t.picture,alt:``}),trailing:(0,Y.jsx)(j,{as:`span`,textStyle:`Body/Base/Regular`,children:Oo(t.price*e.qty)})},e.print)})})]}),(0,Y.jsx)(Je,{items:[{id:`subtotal`,term:`Subtotal (${W(o,`print`)})`,description:Oo(c)},{id:`shipping`,term:`Shipping`,description:u?Oo(u):`Free`},{id:`tax`,term:`Tax (8%)`,description:Oo(d)},{id:`total`,term:`Total`,description:Oo(f),emphasis:!0}]})]})}var Ro={name:`Đìzai Studio`,initial:`Đ`,plan:`Pro`,seats:60,domain:`dizai.studio`},zo=new Date(2026,8,30,15,20),Bo=`linh.hoang@dizai.studio`,Vo=[`Owner`,`Admin`,`Member`,`Guest`],Ho=[`Active`,`Invited`,`Suspended`],Uo={Active:`green`,Invited:`blue`,Suspended:`neutral`},Wo={Owner:0,Admin:1,Member:2,Guest:3},Go={Active:0,Invited:1,Suspended:2},Ko=[{value:`Admin`,caption:`Manages members, billing and workspace settings`},{value:`Member`,caption:`Works in every project and invites guests`},{value:`Guest`,caption:`Sees only the projects they're added to, free of charge`}],qo=e=>{let t=e.toLowerCase().split(` `);return`${t.slice(0,-1).join(``)}.${t.at(-1)}@${Ro.domain}`},X=(e,t,n,r,i,a=qo(e))=>({id:a,name:e,email:a,role:t,status:n,lastActive:r,theme:i}),Jo=[X(`Khoa Dang`,`Owner`,`Active`,`2026-09-30T11:40`,`neutral`),X(`Linh Hoang`,`Admin`,`Active`,`2026-09-30T15:20`,`yellow`),X(`Thu Bui`,`Admin`,`Active`,`2026-09-30T09:05`,`red`),X(`Gia Pham`,`Admin`,`Active`,`2026-09-29T18:12`,`indigo`),{...X(`Alex Duong`,`Member`,`Active`,`2026-09-30T15:07`,`blue`),photo:tt},X(`Bao Nguyen`,`Member`,`Active`,`2026-09-30T14:52`,`green`),X(`Chi Tran`,`Member`,`Active`,`2026-09-30T10:18`,`pink`),X(`Em Pham`,`Member`,`Active`,`2026-09-28T10:30`,`orange`),X(`Minh Anh Vo`,`Member`,`Active`,`2026-09-30T14:25`,`violet`),X(`Lena Fischer`,`Member`,`Active`,`2026-09-30T08:02`,`cyan`),X(`Quynh Nhu Le`,`Member`,`Active`,`2026-09-29T16:12`,`plum`),X(`Tuan Ho`,`Member`,`Active`,`2026-09-25T17:45`,`teal`),X(`Mai Phan`,`Member`,`Active`,`2026-09-30T13:36`,`crimson`),X(`Duy Le`,`Member`,`Active`,`2026-09-30T15:11`,`teal`),X(`James Carter`,`Member`,`Active`,`2026-09-30T06:48`,`brown`),X(`Hieu Tran`,`Member`,`Active`,`2026-09-30T12:20`,`blue`),X(`Long Nguyen`,`Member`,`Active`,`2026-09-29T21:05`,`green`),X(`Phuong Dao`,`Member`,`Active`,`2026-09-30T14:02`,`pink`),X(`Nam Vu`,`Member`,`Active`,`2026-09-26T11:30`,`indigo`),X(`Trang Ngo`,`Member`,`Active`,`2026-09-30T10:47`,`orange`),X(`Khanh Ly`,`Member`,`Active`,`2026-09-30T15:16`,`purple`),X(`Son Truong`,`Member`,`Active`,`2026-09-29T10:55`,`cyan`),X(`Vy Huynh`,`Member`,`Active`,`2026-09-30T09:40`,`yellow`),X(`Kenji Watanabe`,`Member`,`Active`,`2026-09-30T13:05`,`red`),X(`Thanh Bui`,`Member`,`Active`,`2026-09-24T15:20`,`teal`),X(`Hung Do`,`Member`,`Active`,`2026-09-30T11:12`,`brown`),X(`An Mai`,`Member`,`Active`,`2026-09-30T14:40`,`violet`),X(`Tam Nguyen`,`Member`,`Active`,`2026-09-30T08:55`,`plum`),X(`Lucas Moreau`,`Member`,`Suspended`,`2026-08-21T17:40`,`blue`),X(`Nhat Pham`,`Member`,`Active`,`2026-09-30T12:48`,`green`),X(`Ha Vu`,`Member`,`Active`,`2026-09-29T08:30`,`crimson`),X(`Quang Le`,`Member`,`Active`,`2026-09-30T10:05`,`indigo`),X(`Hana Kim`,`Member`,`Active`,`2026-09-30T14:58`,`plum`),X(`Tien Dang`,`Member`,`Active`,`2026-09-30T09:26`,`orange`),X(`Ngoc Tran`,`Member`,`Active`,`2026-09-27T20:14`,`pink`),X(`Olivia Grant`,`Member`,`Active`,`2026-09-30T03:10`,`cyan`),X(`Vinh Ho`,`Member`,`Active`,`2026-09-30T11:58`,`teal`),X(`Yen Chau`,`Member`,`Active`,`2026-09-14T10:30`,`yellow`),X(`Priya Raman`,`Member`,`Active`,`2026-09-30T13:50`,`crimson`),X(`Daniel Brooks`,`Member`,`Active`,`2026-09-30T01:22`,`purple`),X(`Lan Vo`,`Member`,`Active`,`2026-09-30T10:33`,`green`),X(`Kim Ngan Phan`,`Member`,`Active`,`2026-09-29T14:44`,`violet`),X(`Diego Alvarez`,`Member`,`Suspended`,`2026-07-31T18:05`,`orange`),X(`Thao Nguyen`,`Member`,`Active`,`2026-09-30T15:02`,`blue`),X(`Huong Le`,`Member`,`Active`,`2026-09-30T08:15`,`pink`),X(`Binh Tran`,`Member`,`Active`,`2026-09-23T09:40`,`brown`),X(`Sarah Lim`,`Member`,`Active`,`2026-09-30T12:05`,`teal`),X(`Phat Nguyen`,`Member`,`Active`,`2026-09-30T07:50`,`indigo`),X(`Thu Ha Nguyen`,`Guest`,`Active`,`2026-09-29T11:20`,`orange`,`thuha.nguyen@lotuscoffee.example`),X(`Sofia Marin`,`Guest`,`Active`,`2026-09-22T16:00`,`pink`,`sofia@studiomarin.example`),X(`Ravi Menon`,`Guest`,`Suspended`,`2025-12-18T10:00`,`neutral`,`ravi.menon@ledgerly.example`),X(`Nhi Dang`,`Member`,`Invited`,null,`violet`),X(`Owen Clarke`,`Member`,`Invited`,null,`cyan`),X(`Bich Ngoc Ha`,`Member`,`Invited`,null,`green`),X(`Mei Lin Chua`,`Guest`,`Invited`,null,`yellow`,`meilin.chua@lotuscoffee.example`)],Yo=[`blue`,`green`,`orange`,`pink`,`violet`,`teal`,`cyan`,`plum`],Xo=[{id:`joined`,title:`Quynh Nhu Le joined the workspace`,caption:`Yesterday at 4:12 pm`,icon:`icon-user-check-line`},{id:`pending`,title:`Owen Clarke hasn't joined yet`,caption:`The invite expires Friday`,icon:`icon-mail-01-line`},{id:`seats`,title:`Your plan is almost full`,caption:`Monday at 9:00 am`,icon:`icon-users-line`}],Zo=[{items:[{id:`home`,label:`Home`,icon:`icon-home-03-line`},{id:`projects`,label:`Projects`,icon:`icon-folder-line`},{id:`reports`,label:`Reports`,icon:`icon-bar-chart-square-01-line`}]},{label:`Admin`,items:[{id:`members`,label:`Team members`,icon:`icon-users-line`},{id:`billing`,label:`Billing`,icon:`icon-credit-card-line`},{id:`security`,label:`Security`,icon:`icon-shield-tick-line`},{id:`settings`,label:`Settings`,icon:`icon-settings-01-line`}]}],Qo=[{id:`billing`,label:`Billing`,icon:`icon-credit-card-line`},{id:`security`,label:`Security`,icon:`icon-shield-tick-line`},{id:`settings`,label:`Settings`,icon:`icon-settings-01-line`}];function $o({children:e}){return Ne()?.layout===`mobile`?(0,Y.jsx)(Y.Fragment,{children:e}):null}function es({title:e,entries:t,open:n,onOpenChange:r}){let i=t.filter(e=>e.type!==`separator`&&e.type!==`group`&&!e.disabled);return(0,Y.jsx)(ie,{type:`action`,open:n,onOpenChange:r,title:e,items:i.map(({id:e,label:t,icon:n,danger:r})=>({id:e,label:t,icon:n,destructive:r})),onSelect:e=>{r(!1),i.find(t=>t.id===e.id)?.onSelect?.()}})}var ts=e=>{let t=e.split(` `);return`${t[0][0]}${t.length>1?t.at(-1)[0]:``}`.toUpperCase()},ns=e=>e.split(`@`)[0].split(/[._-]+/).filter(Boolean).map(e=>e[0].toUpperCase()+e.slice(1)).join(` `),rs=e=>e.length<=2?e.join(` and `):e.length===3?`${e[0]}, ${e[1]} and ${e[2]}`:`${e[0]}, ${e[1]} and ${W(e.length-2,`other`)}`,is=e=>rs(e.map(e=>e.name)),as=(e,t)=>t===1?`${e===`Admin`?`an`:`a`} ${e.toLowerCase()}`:`${e.toLowerCase()}s`,os=/^[^@\s]+@[^@\s]+\.[^@\s]+$/,ss=e=>[...new Set(e.split(/[\s,;]+/).map(e=>e.trim().toLowerCase()).filter(Boolean))],cs=e=>e.toLocaleTimeString(`en-US`,{hour:`numeric`,minute:`2-digit`}).toLowerCase(),ls=e=>new Date(e.getFullYear(),e.getMonth(),e.getDate()).getTime();function us(e){let t=new Date(e),n=Math.floor((zo.getTime()-t.getTime())/6e4);if(n<1)return`Just now`;if(n<60)return`${W(n,`minute`)} ago`;let r=Math.round((ls(zo)-ls(t))/864e5);return r===0?cs(t):r===1?`Yesterday at ${cs(t)}`:r<7?`${t.toLocaleDateString(`en-US`,{weekday:`long`})} at ${cs(t)}`:t.getFullYear()===zo.getFullYear()?`${t.toLocaleDateString(`en-US`,{month:`short`,day:`numeric`})} at ${cs(t)}`:t.toLocaleDateString(`en-US`,{month:`short`,day:`numeric`,year:`numeric`})}var ds={member:(e,t)=>e.name.localeCompare(t.name),role:(e,t)=>Wo[e.role]-Wo[t.role]||e.name.localeCompare(t.name),status:(e,t)=>Go[e.status]-Go[t.status]||e.name.localeCompare(t.name),active:(e,t)=>(e.lastActive??``).localeCompare(t.lastActive??``)},fs=e=>e.role!==`Owner`&&e.id!==Bo;function ps(){let{toast:e,dismiss:t}=re(),n=we()?.breakpoint===`mobile`,[r,c]=(0,J.useState)(Jo),[u,d]=(0,J.useState)(``),[m,_]=(0,J.useState)([]),[v,ee]=(0,J.useState)([]),[y,ne]=(0,J.useState)({columnId:`member`,direction:`asc`}),[b,w]=(0,J.useState)(1),[T,D]=(0,J.useState)(10),[O,ae]=(0,J.useState)([]),[A,se]=(0,J.useState)(!1),[ce,N]=(0,J.useState)(!1),[ue,P]=(0,J.useState)([]),[pe,R]=(0,J.useState)(!1),[z,he]=(0,J.useState)([]),[ge,B]=(0,J.useState)(!1),[V,ve]=(0,J.useState)(Xo.length),[be,xe]=(0,J.useState)(null),[Se,U]=(0,J.useState)(null),[Ee,G]=(0,J.useState)(null),De=(0,J.useRef)(null),K=(0,J.useRef)(null),Oe=(0,J.useRef)(null),Ae=r.filter(e=>e.role!==`Guest`).length,je=Math.max(0,Ro.seats-Ae),Ne=(0,J.useMemo)(()=>{let e=u.trim().toLowerCase(),t=r.filter(t=>(!e||t.name.toLowerCase().includes(e)||t.email.includes(e))&&(!m.length||m.includes(t.role))&&(!v.length||v.includes(t.status)));if(!y)return t;let n=y.direction===`asc`?1:-1;return[...t].sort((e,t)=>y.columnId===`active`&&(!e.lastActive||!t.lastActive)?Number(!e.lastActive)-Number(!t.lastActive):ds[y.columnId](e,t)*n)},[r,u,m,v,y]),Pe=Math.max(1,Math.ceil(Ne.length/T)),Fe=Math.min(b,Pe),Ie=Ne.slice((Fe-1)*T,Fe*T),Be=Ne.filter(e=>O.includes(e.id)),He=Be.filter(fs),Ue=Be.filter(e=>!fs(e)).map(e=>e.id===Bo?`you`:`the owner`),We=t=>e({title:`${t} isn't part of this demo`}),Ge=e=>{e(),w(1),ae([])},qe=()=>{Ge(()=>{d(``),_([]),ee([])}),Oe.current?.focus()},Je=(n,i,a,o)=>{let s=new Set(n.map(e=>e.id)),l=n.map(e=>({person:e,index:r.findIndex(t=>t.id===e.id)})).sort((e,t)=>e.index-t.index);c(e=>e.flatMap(e=>s.has(e.id)?i(e)??[]:[e]));let u=()=>c(e=>{let t=e.filter(e=>!s.has(e.id));return l.forEach(({person:e,index:n})=>t.splice(n,0,e)),t}),d=e({title:a,children:o,action:{label:`Undo`,onClick:()=>{u(),t(d)}}})},Ye=t=>{navigator.clipboard?.writeText(t.email).catch(()=>void 0),e({title:`Email copied`,children:t.email})},Xe=t=>e({title:`Invite resent`,children:`To ${t.email}`}),Qe=(e,t)=>Je([e],e=>({...e,status:t}),t===`Suspended`?`Access suspended`:`Access restored`,t===`Suspended`?`${e.name} can't sign in until you restore it`:`${e.name} can sign in again`),$e=e=>Je([e],()=>null,`Invite revoked`,`The link sent to ${e.email} no longer works`),et=e=>{he(e),R(!0)},tt=()=>{let t=new Set(z.map(e=>e.id));c(e=>e.filter(e=>!t.has(e.id))),ae(e=>e.filter(e=>!t.has(e))),R(!1),e({title:z.length===1?`${z[0].name} removed`:`${W(z.length,`member`)} removed`})},nt=de({initialValues:{emails:``,role:`Member`,message:``},validate:e=>{let t=ss(e.emails),n=t.find(e=>!os.test(e)),i=t.find(e=>r.some(t=>t.email===e)),a=e.role===`Guest`?0:t.length;return{emails:t.length?n?`“${n}” isn't an email address. Use the form name@dizai.studio`:i?`${i} is already in the workspace`:a>je?`Only ${W(je,`seat`)} left. Invite fewer people or invite them as guests`:void 0:`Enter at least one email address, like name@dizai.studio`}},onSubmit:(n,{reset:r})=>{let i=ss(n.emails),a=n.role;c(e=>[...e,...i.map((t,n)=>({id:t,name:ns(t),email:t,role:a,status:`Invited`,lastActive:null,theme:Yo[(e.length+n)%Yo.length]}))]),se(!1),r();let o=e({title:i.length===1?`Invite sent`:`${W(i.length,`invite`)} sent`,children:`To ${rs(i)}`,action:{label:`View`,onClick:()=>{t(o),Ge(()=>{d(``),_([]),ee([`Invited`])})}}})}}),rt=()=>{nt.reset(),se(!0)},it=()=>e({title:`Member list exported`,children:`${W(Ne.length,`member`)} · dizai-studio-members.csv`}),at=()=>{ve(0),B(e=>!e)},ot=e=>{e||G(null)},st=[{id:`profile`,label:`Profile`,icon:`icon-user-circle-line`,onSelect:()=>We(`Profile`)},{type:`separator`},{id:`sign-out`,label:`Sign out`,icon:`icon-log-out-01-line`,onSelect:()=>We(`Signing out`)}],ct=`Everyone with access to the ${Ro.name} workspace. ${Ae} of ${Ro.seats} seats are in use.`,lt=de({initialValues:{role:`Member`},onSubmit:e=>{let t=e.role,n=ue.filter(e=>e.role!==t);N(!1),ae([]),n.length&&Je(n,e=>({...e,role:t}),`Role changed`,n.length===1?`${n[0].name} is now ${as(t,1)}`:`${W(n.length,`member`)} are now ${as(t,2)}`)}}),ut=e=>{P(e),lt.reset({role:e.length===1?e[0].role:`Member`}),N(!0)},dt=e=>{let t=e.role===`Owner`?`The owner always has full access`:e.id===Bo?`Another admin can change your role`:void 0;return[{id:`copy`,label:`Copy email`,icon:`icon-copy-line`,onSelect:()=>Ye(e)},e.status===`Invited`&&{id:`resend`,label:`Resend invite`,icon:`icon-send-01-line`,onSelect:()=>Xe(e)},{id:`role`,label:`Change role…`,icon:`icon-user-edit-line`,disabled:!!t,caption:t,onSelect:()=>ut([e])},e.status===`Active`&&!t&&{id:`suspend`,label:`Suspend access`,icon:`icon-slash-circle-01-line`,onSelect:()=>Qe(e,`Suspended`)},e.status===`Suspended`&&{id:`restore`,label:`Restore access`,icon:`icon-refresh-cw-01-line`,onSelect:()=>Qe(e,`Active`)},{type:`separator`},e.status===`Invited`?{id:`revoke`,label:`Revoke invite`,icon:`icon-user-x-line`,danger:!0,onSelect:()=>$e(e)}:{id:`remove`,label:`Remove member`,icon:`icon-user-x-line`,danger:!0,disabled:!!t,caption:e.role===`Owner`?`Transfer ownership first`:e.id===Bo?`You can't remove yourself`:void 0,onSelect:()=>et([e])}].filter(e=>!!e)},ft=[{id:`member`,header:`Member`,sortable:!0,cell:e=>(0,Y.jsx)(fe,{bold:!0,caption:e.email,media:(0,Y.jsx)(L,{size:`sm`,theme:e.theme,src:e.photo,alt:``,children:ts(e.name)}),children:e.id===Bo?`${e.name} (you)`:e.name})},{id:`role`,header:`Role`,width:`120px`,sortable:!0,cell:e=>(0,Y.jsx)(g,{children:e.role})},{id:`status`,header:`Status`,width:`136px`,sortable:!0,cell:e=>(0,Y.jsx)(te,{children:(0,Y.jsx)(Ve,{theme:Uo[e.status],background:`subtle`,children:e.status})})},{id:`active`,header:`Last active`,width:`200px`,sortable:!0,cell:e=>(0,Y.jsx)(g,{children:e.lastActive?us(e.lastActive):(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(j,{as:`span`,"aria-hidden":`true`,children:`—`}),(0,Y.jsx)(ye,{children:`Not signed in yet`})]})})},{id:`actions`,header:(0,Y.jsx)(ye,{children:`Actions`}),width:`64px`,align:`right`,cell:e=>(0,Y.jsx)(me,{children:(0,Y.jsx)(S,{align:`end`,items:dt(e),trigger:(0,Y.jsx)(l,{appearance:`flat`,level:`primary`,"aria-label":`Actions for ${e.name}`,icon:`icon-dots-horizontal-line`})})})}],pt=(e,t)=>e.includes(t)?e.filter(e=>e!==t):[...e,t],mt={Role:{options:Vo,values:m,setValues:_},Status:{options:Ho,values:v,setValues:ee}},ht=e=>{let{options:t,values:r,setValues:a}=mt[e],o={variant:`advanced`,size:`md`,dropdown:!0,selectionMode:`multiple`,selected:r.length>0,selectionCount:r.length,onClearSelection:()=>Ge(()=>a([]))};return n?(0,Y.jsx)(i,{...o,"aria-haspopup":`dialog`,"aria-expanded":be===e,onClick:()=>xe(e),children:r.length===1?r[0]:e}):(0,Y.jsx)(i,{...o,popoverMultiple:!0,popoverLabel:e,popoverItems:t.map(e=>({id:e,label:e,selected:r.includes(e)})),onPopoverSelect:e=>Ge(()=>a(pt(r,e.id))),children:r.length===1?r[0]:e})},gt=m.length>0||v.length>0||!u.trim()?(0,Y.jsx)(oe,{title:`No members match`,headingLevel:2,icon:`icon-search-medium-line`,secondaryAction:{label:`Clear filters`,onClick:qe},children:`Try another role or status.`}):(0,Y.jsx)(oe,{title:`No results for “${u.trim()}”`,headingLevel:2,icon:`icon-search-medium-line`,secondaryAction:{label:`Clear search`,onClick:()=>{Ge(()=>d(``)),Oe.current?.focus()}},children:`Search by name or email address.`});return(0,Y.jsxs)(C,{sidebar:(0,Y.jsx)(Le,{brand:(0,Y.jsxs)(M,{direction:`row`,gap:`xs`,align:`center`,children:[(0,Y.jsx)(L,{size:`sm`,shape:`square`,theme:`violet`,alt:``,children:Ro.initial}),(0,Y.jsx)(j,{as:`span`,textStyle:`Body/Base/Bold`,children:Ro.name})]}),sections:Zo,selectedId:`members`,onItemClick:e=>{e.id!==`members`&&We(e.label)}}),header:(0,Y.jsx)(a,{leading:(0,Y.jsx)(h,{master:!1,items:[{id:`admin`,label:`Admin`},{id:`members`,label:`Team members`}],onNavigate:(e,t)=>{t.preventDefault(),e.id!==`members`&&We(String(e.label))}}),actions:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(Ze,{icon:`icon-bell-01-line`,"aria-label":`Notifications`,count:V,"aria-expanded":ge,onClick:at}),(0,Y.jsx)(S,{align:`end`,trigger:(0,Y.jsx)(le,{name:`Linh Hoang`,theme:`yellow`}),items:st})]}),main:(0,Y.jsx)(I,{title:`Team members`,description:ct,actions:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(f,{level:`tertiary`,startIcon:`icon-download-01-line`,onClick:it,children:`Export`}),(0,Y.jsx)(f,{level:`primary`,startIcon:`icon-user-plus-line`,onClick:rt,children:`Invite members`})]})})}),topNavigation:(0,Y.jsx)(k,{title:`Team members`,largeTitle:`Team members`,leading:(0,Y.jsx)(le,{name:`Linh Hoang`,theme:`yellow`,"aria-haspopup":`dialog`,"aria-expanded":Ee===`account`,onClick:()=>G(`account`)}),trailing:[{icon:`icon-plus-line`,label:`Invite members`,onClick:rt},{icon:`icon-bell-01-line`,label:V?`Notifications, ${V} new`:`Notifications`,dot:V>0,onClick:at},{icon:`icon-dots-horizontal-line`,label:`More actions`,onClick:()=>G(`actions`)}]}),bottomNavigation:(0,Y.jsx)(x,{"aria-label":Ro.name,value:`members`,showLabels:!0,onValueChange:e=>{e===`more`?G(`pages`):e!==`members`&&We(Zo[0].items.find(t=>t.id===e)?.label??`This page`)},items:[{id:`home`,label:`Home`,icon:`icon-home-03-line`,selectedIcon:`icon-home-03-solid`},{id:`projects`,label:`Projects`,icon:`icon-folder-line`,selectedIcon:`icon-folder-solid`},{id:`reports`,label:`Reports`,icon:`icon-bar-chart-square-01-line`,selectedIcon:`icon-bar-chart-square-01-solid`},{id:`members`,label:`Members`,icon:`icon-users-line`,selectedIcon:`icon-users-solid`},{id:`more`,label:`More`,icon:`icon-dots-horizontal-line`}]}),sidePanel:ge?(0,Y.jsx)(Ce,{type:`standard`,title:`Notifications`,open:!0,onOpenChange:B,children:(0,Y.jsx)(q,{"aria-label":`Notifications`,children:Xo.map(e=>{let t=e.id===`pending`?r.find(e=>e.name===`Owen Clarke`&&e.status===`Invited`):void 0;return(0,Y.jsx)(s,{title:e.title,caption:e.id===`seats`?`${Ae} of ${Ro.seats} seats in use · ${e.caption}`:e.caption,leading:(0,Y.jsx)(_e,{icon:e.icon,background:`subtle`,size:`md`}),trailing:t?(0,Y.jsx)(l,{appearance:`flat`,level:`primary`,size:`md`,icon:`icon-send-01-line`,"aria-label":`Resend invite to ${t.name}`,onClick:()=>Xe(t)}):void 0},e.id)})})}):void 0,children:[(0,Y.jsxs)(M,{gap:`md`,children:[(0,Y.jsx)($o,{children:(0,Y.jsx)(j,{tone:`base`,children:ct})}),(0,Y.jsxs)(H,{columns:{mobile:1,desktop:`minmax(0, 240px) 1fr`},gap:`sm`,align:`center`,children:[(0,Y.jsx)(Ke,{ref:Oe,"aria-label":`Search members`,placeholder:`Search members`,value:u,onValueChange:e=>Ge(()=>d(e))}),(0,Y.jsxs)(M,{direction:`row`,gap:`xs`,align:`center`,wrap:!0,children:[ht(`Role`),ht(`Status`),m.length>0&&v.length>0?(0,Y.jsx)(f,{level:`tertiary`,onClick:()=>{Ge(()=>{_([]),ee([])}),Oe.current?.focus()},children:`Clear all`}):null]})]}),n?Ie.length?(0,Y.jsx)(q,{ref:K,"aria-label":`Team members`,children:Ie.map(e=>(0,Y.jsx)(s,{title:e.id===Bo?`${e.name} (you)`:e.name,selected:Se?.id===e.id,onClick:()=>U(e),caption:(0,Y.jsx)(j,{as:`span`,textStyle:`Body/Small/Regular`,tone:`light`,style:{overflowWrap:`anywhere`},children:e.email}),leading:(0,Y.jsx)(L,{size:`md`,theme:e.theme,background:`subtle`,src:e.photo,alt:``,children:ts(e.name)}),trailing:(0,Y.jsxs)(M,{gap:`2xs`,align:`end`,children:[(0,Y.jsx)(j,{as:`span`,textStyle:`Body/Small/Regular`,tone:`base`,children:e.role}),(0,Y.jsx)(Ve,{size:`sm`,theme:Uo[e.status],background:`subtle`,children:e.status})]})},e.id))}):gt:(0,Y.jsx)(o,{ref:De,"aria-label":`Team members`,rows:Ie,getRowId:e=>e.id,columns:ft,sort:y,onSortChange:e=>{ne(e),w(1)},selectable:!0,selectedIds:O,onSelectionChange:ae,empty:gt,bulkActions:()=>{let e=Ue.length?` (skips ${Ue.join(` and `)})`:``;return[{id:`role`,icon:`icon-user-edit-line`,label:`Change role for ${W(He.length,`member`)}${e}`,disabled:!He.length,onClick:()=>ut(He)},{id:`remove`,icon:`icon-user-x-line`,label:`Remove ${W(He.length,`member`)}${e}`,disabled:!He.length,onClick:()=>et(He)}]}}),Ne.length>10?(0,Y.jsx)(M,{direction:`row`,justify:`end`,children:(0,Y.jsx)(ze,{theme:`inline`,"aria-label":`Team members pages`,page:Fe,total:Ne.length,pageSize:T,pageSizeOptions:[10,25,50],onPageChange:e=>{w(e),(De.current??K.current)?.scrollIntoView({block:`nearest`})},onPageSizeChange:e=>{D(e),w(1)}})}):null]}),(0,Y.jsx)(ie,{open:be!==null,onOpenChange:e=>{e||xe(null)},title:be??`Filter`,primaryAction:{label:`Show ${W(Ne.length,`member`)}`},children:be?(0,Y.jsx)(q,{"aria-label":be,children:mt[be].options.map(e=>{let{values:t,setValues:n}=mt[be],r=t.includes(e);return(0,Y.jsx)(s,{title:e,selected:r,trailing:r?(0,Y.jsx)(Re,{name:`icon-check-line`,size:`base`,decorative:!0}):void 0,onClick:()=>Ge(()=>n(pt(t,e)))},e)})}):null}),(0,Y.jsx)(es,{title:Se?.name??`Member`,entries:Se?dt(Se):[],open:Se!==null,onOpenChange:e=>{e||U(null)}}),(0,Y.jsx)(es,{title:`Linh Hoang`,entries:st,open:Ee===`account`,onOpenChange:ot}),(0,Y.jsx)(es,{title:`Team members`,open:Ee===`actions`,onOpenChange:ot,entries:[{id:`export`,label:`Export member list`,icon:`icon-download-01-line`,onSelect:it}]}),(0,Y.jsx)(es,{title:`More`,open:Ee===`pages`,onOpenChange:ot,entries:Qo.map(e=>({...e,onSelect:()=>We(e.label)}))}),(0,Y.jsxs)(Me,{open:A,onOpenChange:se,title:`Invite members`,onSubmit:nt.handleSubmit,description:`${W(je,`seat`)} left on the ${Ro.plan} plan. Guests don't need one.`,primaryAction:{label:`Send invites`},secondaryAction:{label:`Cancel`},children:[(0,Y.jsx)(p,{label:`Email addresses`,autoComplete:`off`,inputMode:`email`,placeholder:`nhi.dang@dizai.studio`,helpText:`Separate addresses with commas`,"data-autofocus":``,...nt.field(`emails`)}),(0,Y.jsx)(ke,{legend:`Role`,kind:`radio`,children:Ko.map(e=>(0,Y.jsx)(E,{label:e.value,caption:e.caption,...nt.radioField(`role`,e.value)},e.value))}),(0,Y.jsx)(F,{label:`Personal message`,labelOptional:!0,rows:3,maxLength:200,characterLimit:!0,placeholder:`Welcome to the studio! Your first projects are waiting in Lumen.`,...nt.field(`message`)})]}),(0,Y.jsx)(Me,{open:ce,onOpenChange:N,title:`Change role`,onSubmit:lt.handleSubmit,description:ue.length===1?`${ue[0].name} · ${ue[0].email}`:`For ${is(ue)}`,primaryAction:{label:`Change role`},secondaryAction:{label:`Cancel`},children:(0,Y.jsx)(ke,{legend:`Role`,kind:`radio`,children:Ko.map(e=>(0,Y.jsx)(E,{label:e.value,caption:e.caption,...lt.radioField(`role`,e.value)},e.value))})}),(0,Y.jsx)(Te,{open:pe,onOpenChange:R,theme:`negative`,title:z.length===1?`Remove ${z[0].name}?`:`Remove ${W(z.length,`member`)}?`,description:`${is(z)} ${z.length===1?`loses`:`lose`} access to ${Ro.name} right away. Their files and comments stay in the workspace.`,primaryAction:{label:z.length===1?`Remove member`:`Remove members`,level:`danger`,onClick:tt},secondaryAction:{label:`Cancel`,autoFocus:!0,onClick:()=>R(!1)}})]})}var ms=`/**
 * Template: admin list (the team members of a workspace). Copy it into your app and replace the sample data and handlers.
 * Render it inside your app's <ZenProvider>. Uses only @zen-ds/react components, no custom CSS.
 *
 * - AppShell, Sidebar pattern. The header's top row: Breadcrumbs, Notifications (a docked Side Panel) and the account
 *   menu. Its Main row: the PageHeader, with seat usage in the description, Export (Tertiary) and Invite members
 *   (Primary → a validated ModalForm).
 * - Toolbar: Search by name or email, Role and Status filter chips, and Clear all once both filters are on.
 * - Table: select rows, sort by member, role, status or last active; each row's Menu copies the email, resends or revokes an
 *   invite, changes the role, suspends or restores access and removes the member (negative Dialog). Undoable changes
 *   act at once and offer Undo in a Toast. Inline Pagination below.
 * - Selected rows bring up the Table's bulk-action bar (Figma Popover/Bulk-Action): Change role and Remove for the
 *   whole selection, skipping you and the owner.
 * - Phone and upright tablet (the shell's mobile layout, below 1024px): a TopNavigation with the account (its menu in a
 *   Bottom Sheet), Invite members, Notifications and More (Export), the seat usage at the top of the page, and a Bottom
 *   Navigation with the Sidebar's first four rows and More (the rest in a sheet). On a phone the members are a List; a row
 *   opens its actions in a Bottom Sheet, and the filter chips open theirs in one.
 */
import { useMemo, useRef, useState, type ReactNode } from "react";
import {
  AppShell,
  AppShellAccount,
  AppShellAction,
  AppShellHeader,
  Avatar,
  Badge,
  BottomNavigation,
  BottomSheet,
  Breadcrumbs,
  Button,
  Chip,
  Dialog,
  DockIcon,
  EmptyState,
  FormFieldset,
  Grid,
  Icon,
  IconButton,
  InputField,
  List,
  ListItem,
  Menu,
  ModalForm,
  PageHeader,
  Pagination,
  RadioButton,
  Search,
  SidePanel,
  Sidebar,
  Stack,
  Table,
  TableActions,
  TableBadges,
  TableMedia,
  TableText,
  Text,
  TextAreaField,
  TopNavigation,
  VisuallyHidden,
  plural,
  useFormState,
  useAppShell,
  useToast,
  useZen,
  type AvatarTheme,
  type BadgeTheme,
  type IconName,
  type MenuEntry,
  type MenuItemData,
  type SidebarSection,
  type TableColumn,
  type TableSort,
} from "@zen-ds/react";
import alexPhoto from "./hr/assets/account-photo.jpg";

/* ── Sample data: replace with your own ─────────────────────────────── */
const workspace = { name: "Đìzai Studio", initial: "Đ", plan: "Pro", seats: 60, domain: "dizai.studio" };
/** "Now" for the sample timestamps: Wednesday, Sep 30, 2026 at 3:20 pm. */
const NOW = new Date(2026, 8, 30, 15, 20);
/** The signed-in admin. */
const ME = "linh.hoang@dizai.studio";

type Role = "Owner" | "Admin" | "Member" | "Guest";
type Status = "Active" | "Invited" | "Suspended";
type Member = { id: string; name: string; email: string; role: Role; status: Status; lastActive: string | null; theme: AvatarTheme; photo?: string };

const roles: Role[] = ["Owner", "Admin", "Member", "Guest"];
const statuses: Status[] = ["Active", "Invited", "Suspended"];
const statusTheme: Record<Status, BadgeTheme> = { Active: "green", Invited: "blue", Suspended: "neutral" };
const roleRank: Record<Role, number> = { Owner: 0, Admin: 1, Member: 2, Guest: 3 };
const statusRank: Record<Status, number> = { Active: 0, Invited: 1, Suspended: 2 };
/** The roles an admin can give; ownership moves through its own transfer flow. */
const roleChoices: Array<{ value: Exclude<Role, "Owner">; caption: string }> = [
  { value: "Admin", caption: "Manages members, billing and workspace settings" },
  { value: "Member", caption: "Works in every project and invites guests" },
  { value: "Guest", caption: "Sees only the projects they're added to, free of charge" },
];

/** "Minh Anh Vo" → "minhanh.vo@dizai.studio". */
const emailOf = (name: string) => {
  const parts = name.toLowerCase().split(" ");
  return \`\${parts.slice(0, -1).join("")}.\${parts.at(-1)}@\${workspace.domain}\`;
};
const member = (name: string, role: Role, status: Status, lastActive: string | null, theme: AvatarTheme, email = emailOf(name)): Member =>
  ({ id: email, name, email, role, status, lastActive, theme });

const seed: Member[] = [
  member("Khoa Dang", "Owner", "Active", "2026-09-30T11:40", "neutral"),
  member("Linh Hoang", "Admin", "Active", "2026-09-30T15:20", "yellow"),
  member("Thu Bui", "Admin", "Active", "2026-09-30T09:05", "red"),
  member("Gia Pham", "Admin", "Active", "2026-09-29T18:12", "indigo"),
  { ...member("Alex Duong", "Member", "Active", "2026-09-30T15:07", "blue"), photo: alexPhoto },
  member("Bao Nguyen", "Member", "Active", "2026-09-30T14:52", "green"),
  member("Chi Tran", "Member", "Active", "2026-09-30T10:18", "pink"),
  member("Em Pham", "Member", "Active", "2026-09-28T10:30", "orange"),
  member("Minh Anh Vo", "Member", "Active", "2026-09-30T14:25", "violet"),
  member("Lena Fischer", "Member", "Active", "2026-09-30T08:02", "cyan"),
  member("Quynh Nhu Le", "Member", "Active", "2026-09-29T16:12", "plum"),
  member("Tuan Ho", "Member", "Active", "2026-09-25T17:45", "teal"),
  member("Mai Phan", "Member", "Active", "2026-09-30T13:36", "crimson"),
  member("Duy Le", "Member", "Active", "2026-09-30T15:11", "teal"),
  member("James Carter", "Member", "Active", "2026-09-30T06:48", "brown"),
  member("Hieu Tran", "Member", "Active", "2026-09-30T12:20", "blue"),
  member("Long Nguyen", "Member", "Active", "2026-09-29T21:05", "green"),
  member("Phuong Dao", "Member", "Active", "2026-09-30T14:02", "pink"),
  member("Nam Vu", "Member", "Active", "2026-09-26T11:30", "indigo"),
  member("Trang Ngo", "Member", "Active", "2026-09-30T10:47", "orange"),
  member("Khanh Ly", "Member", "Active", "2026-09-30T15:16", "purple"),
  member("Son Truong", "Member", "Active", "2026-09-29T10:55", "cyan"),
  member("Vy Huynh", "Member", "Active", "2026-09-30T09:40", "yellow"),
  member("Kenji Watanabe", "Member", "Active", "2026-09-30T13:05", "red"),
  member("Thanh Bui", "Member", "Active", "2026-09-24T15:20", "teal"),
  member("Hung Do", "Member", "Active", "2026-09-30T11:12", "brown"),
  member("An Mai", "Member", "Active", "2026-09-30T14:40", "violet"),
  member("Tam Nguyen", "Member", "Active", "2026-09-30T08:55", "plum"),
  member("Lucas Moreau", "Member", "Suspended", "2026-08-21T17:40", "blue"),
  member("Nhat Pham", "Member", "Active", "2026-09-30T12:48", "green"),
  member("Ha Vu", "Member", "Active", "2026-09-29T08:30", "crimson"),
  member("Quang Le", "Member", "Active", "2026-09-30T10:05", "indigo"),
  member("Hana Kim", "Member", "Active", "2026-09-30T14:58", "plum"),
  member("Tien Dang", "Member", "Active", "2026-09-30T09:26", "orange"),
  member("Ngoc Tran", "Member", "Active", "2026-09-27T20:14", "pink"),
  member("Olivia Grant", "Member", "Active", "2026-09-30T03:10", "cyan"),
  member("Vinh Ho", "Member", "Active", "2026-09-30T11:58", "teal"),
  member("Yen Chau", "Member", "Active", "2026-09-14T10:30", "yellow"),
  member("Priya Raman", "Member", "Active", "2026-09-30T13:50", "crimson"),
  member("Daniel Brooks", "Member", "Active", "2026-09-30T01:22", "purple"),
  member("Lan Vo", "Member", "Active", "2026-09-30T10:33", "green"),
  member("Kim Ngan Phan", "Member", "Active", "2026-09-29T14:44", "violet"),
  member("Diego Alvarez", "Member", "Suspended", "2026-07-31T18:05", "orange"),
  member("Thao Nguyen", "Member", "Active", "2026-09-30T15:02", "blue"),
  member("Huong Le", "Member", "Active", "2026-09-30T08:15", "pink"),
  member("Binh Tran", "Member", "Active", "2026-09-23T09:40", "brown"),
  member("Sarah Lim", "Member", "Active", "2026-09-30T12:05", "teal"),
  member("Phat Nguyen", "Member", "Active", "2026-09-30T07:50", "indigo"),
  member("Thu Ha Nguyen", "Guest", "Active", "2026-09-29T11:20", "orange", "thuha.nguyen@lotuscoffee.example"),
  member("Sofia Marin", "Guest", "Active", "2026-09-22T16:00", "pink", "sofia@studiomarin.example"),
  member("Ravi Menon", "Guest", "Suspended", "2025-12-18T10:00", "neutral", "ravi.menon@ledgerly.example"),
  member("Nhi Dang", "Member", "Invited", null, "violet"),
  member("Owen Clarke", "Member", "Invited", null, "cyan"),
  member("Bich Ngoc Ha", "Member", "Invited", null, "green"),
  member("Mei Lin Chua", "Guest", "Invited", null, "yellow", "meilin.chua@lotuscoffee.example"),
];
const inviteThemes: AvatarTheme[] = ["blue", "green", "orange", "pink", "violet", "teal", "cyan", "plum"];

type Notice = { id: string; title: string; caption: string; icon: IconName };
const notices: Notice[] = [
  { id: "joined", title: "Quynh Nhu Le joined the workspace", caption: "Yesterday at 4:12 pm", icon: "icon-user-check-line" },
  { id: "pending", title: "Owen Clarke hasn't joined yet", caption: "The invite expires Friday", icon: "icon-mail-01-line" },
  { id: "seats", title: "Your plan is almost full", caption: "Monday at 9:00 am", icon: "icon-users-line" },
];

const nav: SidebarSection[] = [
  { items: [
    { id: "home", label: "Home", icon: "icon-home-03-line" },
    { id: "projects", label: "Projects", icon: "icon-folder-line" },
    { id: "reports", label: "Reports", icon: "icon-bar-chart-square-01-line" },
  ] },
  { label: "Admin", items: [
    { id: "members", label: "Team members", icon: "icon-users-line" },
    { id: "billing", label: "Billing", icon: "icon-credit-card-line" },
    { id: "security", label: "Security", icon: "icon-shield-tick-line" },
    { id: "settings", label: "Settings", icon: "icon-settings-01-line" },
  ] },
];
/** Phone: the Bottom Navigation holds the Sidebar's first four rows and More, which lists these. */
const morePages: Array<{ id: string; label: string; icon: IconName }> = [
  { id: "billing", label: "Billing", icon: "icon-credit-card-line" },
  { id: "security", label: "Security", icon: "icon-shield-tick-line" },
  { id: "settings", label: "Settings", icon: "icon-settings-01-line" },
];

/* ── Layout parts ────────────────────────────────────────────────────── */
/** Only in the shell's mobile layout (below 1024px), where the TopNavigation shows the title alone: the rest of the
 *  PageHeader (its description) opens the page instead. */
function MobileOnly({ children }: { children: ReactNode }) {
  return useAppShell()?.layout === "mobile" ? <>{children}</> : null;
}
/** A Menu's commands in an action Bottom Sheet (popovers are for pointers): no separators and nothing that's off;
 *  choosing one closes the sheet and runs it. */
function ActionSheet({ title, entries, open, onOpenChange }: { title: string; entries: MenuEntry[]; open: boolean; onOpenChange: (open: boolean) => void }) {
  const items = entries.filter((entry): entry is MenuItemData => entry.type !== "separator" && entry.type !== "group" && !entry.disabled);
  return (
    <BottomSheet type="action" open={open} onOpenChange={onOpenChange} title={title}
      items={items.map(({ id, label, icon, danger }) => ({ id, label, icon, destructive: danger }))}
      onSelect={(item) => { onOpenChange(false); items.find((entry) => entry.id === item.id)?.onSelect?.(); }} />
  );
}

/* ── Helpers ─────────────────────────────────────────────────────────── */
/** Avatar text: two initials ("Minh Anh Vo" → "MV"). */
const initials = (name: string) => { const parts = name.split(" "); return \`\${parts[0][0]}\${parts.length > 1 ? parts.at(-1)![0] : ""}\`.toUpperCase(); };
/** "chi.tran@dizai.studio" → "Chi Tran", until the person sets their own name. */
const nameFromEmail = (email: string) => email.split("@")[0].split(/[._-]+/).filter(Boolean).map((part) => part[0].toUpperCase() + part.slice(1)).join(" ");
/** "Bao Nguyen", "Bao Nguyen and Chi Tran", "Bao Nguyen, Chi Tran and 3 others". */
const listOf = (names: string[]) => {
  if (names.length <= 2) return names.join(" and ");
  return names.length === 3 ? \`\${names[0]}, \${names[1]} and \${names[2]}\` : \`\${names[0]}, \${names[1]} and \${plural(names.length - 2, "other")}\`;
};
const nameList = (people: Member[]) => listOf(people.map((person) => person.name));
const roleNoun = (role: Role, count: number) => (count === 1 ? \`\${role === "Admin" ? "an" : "a"} \${role.toLowerCase()}\` : \`\${role.toLowerCase()}s\`);
const EMAIL = /^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$/;
const parseEmails = (text: string) => [...new Set(text.split(/[\\s,;]+/).map((item) => item.trim().toLowerCase()).filter(Boolean))];

/** Timestamps follow one ladder: Just now · 13 minutes ago · 10:30 am · Yesterday at 10:30 am · Friday at 10:30 am ·
 * Sep 14 at 10:30 am · Dec 18, 2025. */
const clock = (date: Date) => date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }).toLowerCase();
const dayStart = (date: Date) => new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
function lastSeen(iso: string) {
  const date = new Date(iso);
  const minutes = Math.floor((NOW.getTime() - date.getTime()) / 60000);
  if (minutes < 1) return "Just now";
  if (minutes < 60) return \`\${plural(minutes, "minute")} ago\`;
  const days = Math.round((dayStart(NOW) - dayStart(date)) / 86400000);
  if (days === 0) return clock(date);
  if (days === 1) return \`Yesterday at \${clock(date)}\`;
  if (days < 7) return \`\${date.toLocaleDateString("en-US", { weekday: "long" })} at \${clock(date)}\`;
  if (date.getFullYear() === NOW.getFullYear()) return \`\${date.toLocaleDateString("en-US", { month: "short", day: "numeric" })} at \${clock(date)}\`;
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

const compare: Record<string, (a: Member, b: Member) => number> = {
  member: (a, b) => a.name.localeCompare(b.name),
  role: (a, b) => roleRank[a.role] - roleRank[b.role] || a.name.localeCompare(b.name),
  status: (a, b) => statusRank[a.status] - statusRank[b.status] || a.name.localeCompare(b.name),
  active: (a, b) => (a.lastActive ?? "").localeCompare(b.lastActive ?? ""),
};
/** The owner and your own account are changed elsewhere (ownership transfer, another admin). */
const editable = (person: Member) => person.role !== "Owner" && person.id !== ME;

export function AdminListTemplate() {
  const { toast, dismiss } = useToast();
  const phone = useZen()?.breakpoint === "mobile";
  const [members, setMembers] = useState(seed);
  const [query, setQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState<string[]>([]);
  const [statusFilter, setStatusFilter] = useState<string[]>([]);
  const [sort, setSort] = useState<TableSort | null>({ columnId: "member", direction: "asc" });
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [selected, setSelected] = useState<string[]>([]);
  const [inviting, setInviting] = useState(false);
  const [roleOpen, setRoleOpen] = useState(false);
  const [roleTargets, setRoleTargets] = useState<Member[]>([]);
  const [removeOpen, setRemoveOpen] = useState(false);
  const [removing, setRemoving] = useState<Member[]>([]);
  const [inboxOpen, setInboxOpen] = useState(false);
  const [unread, setUnread] = useState(notices.length);
  // Phone: the open filter's Bottom Sheet, and the member whose actions are open.
  const [sheet, setSheet] = useState<"Role" | "Status" | null>(null);
  const [acting, setActing] = useState<Member | null>(null);
  // The mobile layout's action sheets: the account menu, the page's other actions (More) and the rest of the navigation.
  const [phoneSheet, setPhoneSheet] = useState<"account" | "actions" | "pages" | null>(null);
  // A new page brings the top of the members back into view (the Table, or the List on a phone).
  const tableRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  // Clearing the search or the filters removes the button that did it, so focus goes back to Search.
  const searchRef = useRef<HTMLInputElement>(null);

  const seatsUsed = members.filter((person) => person.role !== "Guest").length;
  const seatsLeft = Math.max(0, workspace.seats - seatsUsed);

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = members.filter((person) =>
      (!q || person.name.toLowerCase().includes(q) || person.email.includes(q))
      && (!roleFilter.length || roleFilter.includes(person.role))
      && (!statusFilter.length || statusFilter.includes(person.status)));
    if (!sort) return list;
    const direction = sort.direction === "asc" ? 1 : -1;
    return [...list].sort((a, b) => {
      // People who never signed in stay at the end of Last active, whichever way it sorts.
      if (sort.columnId === "active" && (!a.lastActive || !b.lastActive)) return Number(!a.lastActive) - Number(!b.lastActive);
      return compare[sort.columnId](a, b) * direction;
    });
  }, [members, query, roleFilter, statusFilter, sort]);
  const pageCount = Math.max(1, Math.ceil(shown.length / pageSize));
  const current = Math.min(page, pageCount);
  const rows = shown.slice((current - 1) * pageSize, current * pageSize);

  // In the order the table shows them, so names read the same in the Dialog.
  const picked = shown.filter((person) => selected.includes(person.id));
  const pickedEditable = picked.filter(editable);
  const skipped = picked.filter((person) => !editable(person)).map((person) => (person.id === ME ? "you" : "the owner"));

  /* ── Actions ── */
  const notInDemo = (label: string) => toast({ title: \`\${label} isn't part of this demo\` });
  /** Filters and search start again from page 1 with nothing selected, so bulk actions never reach hidden rows. */
  const refine = (apply: () => void) => { apply(); setPage(1); setSelected([]); };
  const clearFilters = () => { refine(() => { setQuery(""); setRoleFilter([]); setStatusFilter([]); }); searchRef.current?.focus(); };
  /** Undoable changes act at once; Undo puts the touched rows back as they were, in their old places. */
  const changeWithUndo = (targets: Member[], change: (person: Member) => Member | null, title: string, detail: string) => {
    const ids = new Set(targets.map((person) => person.id));
    const places = targets.map((person) => ({ person, index: members.findIndex((row) => row.id === person.id) })).sort((a, b) => a.index - b.index);
    setMembers((list) => list.flatMap((person) => (ids.has(person.id) ? change(person) ?? [] : [person])));
    const undo = () => setMembers((list) => {
      const next = list.filter((person) => !ids.has(person.id));
      places.forEach(({ person, index }) => next.splice(index, 0, person));
      return next;
    });
    const id = toast({ title, children: detail, action: { label: "Undo", onClick: () => { undo(); dismiss(id); } } });
  };
  const copyEmail = (person: Member) => {
    void navigator.clipboard?.writeText(person.email).catch(() => undefined);
    toast({ title: "Email copied", children: person.email });
  };
  const resend = (person: Member) => toast({ title: "Invite resent", children: \`To \${person.email}\` });
  const setAccess = (person: Member, status: Status) => changeWithUndo([person], (row) => ({ ...row, status }),
    status === "Suspended" ? "Access suspended" : "Access restored",
    status === "Suspended" ? \`\${person.name} can't sign in until you restore it\` : \`\${person.name} can sign in again\`);
  const revoke = (person: Member) => changeWithUndo([person], () => null, "Invite revoked", \`The link sent to \${person.email} no longer works\`);
  const openRemove = (targets: Member[]) => { setRemoving(targets); setRemoveOpen(true); };
  const confirmRemove = () => {
    const ids = new Set(removing.map((person) => person.id));
    setMembers((list) => list.filter((person) => !ids.has(person.id)));
    setSelected((list) => list.filter((id) => !ids.has(id)));
    setRemoveOpen(false);
    toast({ title: removing.length === 1 ? \`\${removing[0].name} removed\` : \`\${plural(removing.length, "member")} removed\` });
  };

  const invite = useFormState({
    initialValues: { emails: "", role: "Member", message: "" },
    validate: (values) => {
      const emails = parseEmails(values.emails);
      const bad = emails.find((email) => !EMAIL.test(email));
      const taken = emails.find((email) => members.some((person) => person.email === email));
      const seatsNeeded = values.role === "Guest" ? 0 : emails.length;
      return {
        emails: !emails.length ? "Enter at least one email address, like name@dizai.studio"
          : bad ? \`“\${bad}” isn't an email address. Use the form name@dizai.studio\`
          : taken ? \`\${taken} is already in the workspace\`
          : seatsNeeded > seatsLeft ? \`Only \${plural(seatsLeft, "seat")} left. Invite fewer people or invite them as guests\`
          : undefined,
      };
    },
    onSubmit: (values, { reset }) => {
      const emails = parseEmails(values.emails);
      const role = values.role as Role;
      setMembers((list) => [...list, ...emails.map((email, index) => ({ id: email, name: nameFromEmail(email), email, role, status: "Invited" as const, lastActive: null, theme: inviteThemes[(list.length + index) % inviteThemes.length] }))]);
      setInviting(false);
      reset();
      const id = toast({ title: emails.length === 1 ? "Invite sent" : \`\${plural(emails.length, "invite")} sent\`, children: \`To \${listOf(emails)}\`,
        action: { label: "View", onClick: () => { dismiss(id); refine(() => { setQuery(""); setRoleFilter([]); setStatusFilter(["Invited"]); }); } } });
    },
  });
  const startInvite = () => { invite.reset(); setInviting(true); };
  const exportList = () => toast({ title: "Member list exported", children: \`\${plural(shown.length, "member")} · dizai-studio-members.csv\` });
  const toggleInbox = () => { setUnread(0); setInboxOpen((open) => !open); };
  const closePhoneSheet = (open: boolean) => { if (!open) setPhoneSheet(null); };
  const accountItems: MenuEntry[] = [
    { id: "profile", label: "Profile", icon: "icon-user-circle-line", onSelect: () => notInDemo("Profile") },
    { type: "separator" },
    { id: "sign-out", label: "Sign out", icon: "icon-log-out-01-line", onSelect: () => notInDemo("Signing out") },
  ];
  const description = \`Everyone with access to the \${workspace.name} workspace. \${seatsUsed} of \${workspace.seats} seats are in use.\`;

  const roleForm = useFormState({
    initialValues: { role: "Member" },
    onSubmit: (values) => {
      const role = values.role as Role;
      const changing = roleTargets.filter((person) => person.role !== role);
      setRoleOpen(false);
      setSelected([]);
      if (!changing.length) return;
      changeWithUndo(changing, (person) => ({ ...person, role }), "Role changed",
        changing.length === 1 ? \`\${changing[0].name} is now \${roleNoun(role, 1)}\` : \`\${plural(changing.length, "member")} are now \${roleNoun(role, 2)}\`);
    },
  });
  const openRole = (targets: Member[]) => {
    setRoleTargets(targets);
    roleForm.reset({ role: targets.length === 1 ? targets[0].role : "Member" });
    setRoleOpen(true);
  };

  /** Row menu: what an admin can do to this person right now; unavailable steps stay visible with the reason. */
  const rowActions = (person: Member): MenuEntry[] => {
    const locked = person.role === "Owner" ? "The owner always has full access" : person.id === ME ? "Another admin can change your role" : undefined;
    const entries: Array<MenuEntry | false> = [
      { id: "copy", label: "Copy email", icon: "icon-copy-line", onSelect: () => copyEmail(person) },
      person.status === "Invited" && { id: "resend", label: "Resend invite", icon: "icon-send-01-line", onSelect: () => resend(person) },
      { id: "role", label: "Change role…", icon: "icon-user-edit-line", disabled: Boolean(locked), caption: locked, onSelect: () => openRole([person]) },
      person.status === "Active" && !locked && { id: "suspend", label: "Suspend access", icon: "icon-slash-circle-01-line", onSelect: () => setAccess(person, "Suspended") },
      person.status === "Suspended" && { id: "restore", label: "Restore access", icon: "icon-refresh-cw-01-line", onSelect: () => setAccess(person, "Active") },
      { type: "separator" },
      person.status === "Invited"
        ? { id: "revoke", label: "Revoke invite", icon: "icon-user-x-line", danger: true, onSelect: () => revoke(person) }
        : { id: "remove", label: "Remove member", icon: "icon-user-x-line", danger: true, disabled: Boolean(locked),
          caption: person.role === "Owner" ? "Transfer ownership first" : person.id === ME ? "You can't remove yourself" : undefined, onSelect: () => openRemove([person]) },
    ];
    return entries.filter((entry): entry is MenuEntry => Boolean(entry));
  };

  const columns: TableColumn<Member>[] = [
    { id: "member", header: "Member", sortable: true, cell: (row) => (
      <TableMedia bold caption={row.email} media={<Avatar size="sm" theme={row.theme} src={row.photo} alt="">{initials(row.name)}</Avatar>}>
        {row.id === ME ? \`\${row.name} (you)\` : row.name}
      </TableMedia>
    ) },
    { id: "role", header: "Role", width: "120px", sortable: true, cell: (row) => <TableText>{row.role}</TableText> },
    { id: "status", header: "Status", width: "136px", sortable: true, cell: (row) => <TableBadges><Badge theme={statusTheme[row.status]} background="subtle">{row.status}</Badge></TableBadges> },
    { id: "active", header: "Last active", width: "200px", sortable: true, cell: (row) => (
      <TableText>{row.lastActive ? lastSeen(row.lastActive) : <><Text as="span" aria-hidden="true">—</Text><VisuallyHidden>Not signed in yet</VisuallyHidden></>}</TableText>
    ) },
    { id: "actions", header: <VisuallyHidden>Actions</VisuallyHidden>, width: "64px", align: "right", cell: (row) => (
      <TableActions>
        <Menu align="end" items={rowActions(row)} trigger={<IconButton appearance="flat" level="primary" aria-label={\`Actions for \${row.name}\`} icon="icon-dots-horizontal-line" />} />
      </TableActions>
    ) },
  ];

  const toggle = (list: string[], value: string) => (list.includes(value) ? list.filter((item) => item !== value) : [...list, value]);
  const filters = {
    Role: { options: roles as readonly string[], values: roleFilter, setValues: setRoleFilter },
    Status: { options: statuses as readonly string[], values: statusFilter, setValues: setStatusFilter },
  };
  // Desktop: the chip's Popover. Phone: the chip opens a Bottom Sheet with the same choices (popovers are for pointers).
  const filterChip = (label: keyof typeof filters) => {
    const { options, values, setValues } = filters[label];
    const shared = { variant: "advanced", size: "md", dropdown: true, selectionMode: "multiple", selected: values.length > 0, selectionCount: values.length, onClearSelection: () => refine(() => setValues([])) } as const;
    return phone
      ? <Chip {...shared} aria-haspopup="dialog" aria-expanded={sheet === label} onClick={() => setSheet(label)}>{values.length === 1 ? values[0] : label}</Chip>
      : (
        <Chip {...shared} popoverMultiple popoverLabel={label} popoverItems={options.map((option) => ({ id: option, label: option, selected: values.includes(option) }))}
          onPopoverSelect={(item) => refine(() => setValues(toggle(values, item.id)))}>
          {values.length === 1 ? values[0] : label}
        </Chip>
      );
  };
  const filtered = roleFilter.length > 0 || statusFilter.length > 0;
  const empty = filtered || !query.trim()
    ? <EmptyState title="No members match" headingLevel={2} icon="icon-search-medium-line" secondaryAction={{ label: "Clear filters", onClick: clearFilters }}>Try another role or status.</EmptyState>
    : <EmptyState title={\`No results for “\${query.trim()}”\`} headingLevel={2} icon="icon-search-medium-line" secondaryAction={{ label: "Clear search", onClick: () => { refine(() => setQuery("")); searchRef.current?.focus(); } }}>Search by name or email address.</EmptyState>;

  return (
    <AppShell
      sidebar={(
        <Sidebar
          // The workspace mark and name head the Sidebar (brand grows with density; the logo slot is for a logo image).
          brand={<Stack direction="row" gap="xs" align="center"><Avatar size="sm" shape="square" theme="violet" alt="">{workspace.initial}</Avatar><Text as="span" textStyle="Body/Base/Bold">{workspace.name}</Text></Stack>}
          sections={nav}
          selectedId="members"
          // Your router goes here: navigate(\`/\${item.id}\`).
          onItemClick={(item) => { if (item.id !== "members") notInDemo(item.label); }}
        />
      )}
      header={(
        <AppShellHeader
          // The top row: where you are (no Master crumb beside the collapse toggle), then utilities only.
          leading={<Breadcrumbs master={false} items={[{ id: "admin", label: "Admin" }, { id: "members", label: "Team members" }]} onNavigate={(item, event) => { event.preventDefault(); if (item.id !== "members") notInDemo(String(item.label)); }} />}
          actions={<>
            <AppShellAction icon="icon-bell-01-line" aria-label="Notifications" count={unread} aria-expanded={inboxOpen} onClick={toggleInbox} />
            <Menu align="end" trigger={<AppShellAccount name="Linh Hoang" theme="yellow" />} items={accountItems} />
          </>}
          // The Main row: the page's own header with its actions (one Primary).
          main={(
            <PageHeader title="Team members" description={description}
              actions={<>
                <Button level="tertiary" startIcon="icon-download-01-line" onClick={exportList}>Export</Button>
                <Button level="primary" startIcon="icon-user-plus-line" onClick={startInvite}>Invite members</Button>
              </>} />
          )}
        />
      )}
      // Mobile layout: the same header as a TopNavigation (a root: the account leads, Invite members is "+", Export moves
      // to More) and the Sidebar as the Bottom Navigation.
      topNavigation={(
        <TopNavigation title="Team members" largeTitle="Team members"
          leading={<AppShellAccount name="Linh Hoang" theme="yellow" aria-haspopup="dialog" aria-expanded={phoneSheet === "account"} onClick={() => setPhoneSheet("account")} />}
          trailing={[
            { icon: "icon-plus-line", label: "Invite members", onClick: startInvite },
            { icon: "icon-bell-01-line", label: unread ? \`Notifications, \${unread} new\` : "Notifications", dot: unread > 0, onClick: toggleInbox },
            { icon: "icon-dots-horizontal-line", label: "More actions", onClick: () => setPhoneSheet("actions") },
          ]} />
      )}
      bottomNavigation={(
        <BottomNavigation aria-label={workspace.name} value="members" showLabels
          onValueChange={(id) => { if (id === "more") setPhoneSheet("pages"); else if (id !== "members") notInDemo(nav[0].items.find((item) => item.id === id)?.label ?? "This page"); }}
          items={[
            { id: "home", label: "Home", icon: "icon-home-03-line", selectedIcon: "icon-home-03-solid" },
            { id: "projects", label: "Projects", icon: "icon-folder-line", selectedIcon: "icon-folder-solid" },
            { id: "reports", label: "Reports", icon: "icon-bar-chart-square-01-line", selectedIcon: "icon-bar-chart-square-01-solid" },
            // One word under the icon: five tabs leave no room for "Team members".
            { id: "members", label: "Members", icon: "icon-users-line", selectedIcon: "icon-users-solid" },
            { id: "more", label: "More", icon: "icon-dots-horizontal-line" },
          ]} />
      )}
      sidePanel={inboxOpen ? (
        <SidePanel type="standard" title="Notifications" open onOpenChange={setInboxOpen}>
          <List aria-label="Notifications">
            {notices.map((notice) => {
              const owen = notice.id === "pending" ? members.find((person) => person.name === "Owen Clarke" && person.status === "Invited") : undefined;
              return (
                <ListItem key={notice.id} title={notice.title} caption={notice.id === "seats" ? \`\${seatsUsed} of \${workspace.seats} seats in use · \${notice.caption}\` : notice.caption}
                  leading={<DockIcon icon={notice.icon} background="subtle" size="md" />}
                  trailing={owen ? <IconButton appearance="flat" level="primary" size="md" icon="icon-send-01-line" aria-label={\`Resend invite to \${owen.name}\`} onClick={() => resend(owen)} /> : undefined} />
              );
            })}
          </List>
        </SidePanel>
      ) : undefined}
    >
      {/* The Body already pads the page margins: the content sits straight in it, no Container. */}
      <Stack gap="md">
        <MobileOnly><Text tone="base">{description}</Text></MobileOnly>
        {/* Search fills its column; the filter chips (and Clear all, once both are on) share the rest. */}
        <Grid columns={{ mobile: 1, desktop: "minmax(0, 240px) 1fr" }} gap="sm" align="center">
          <Search ref={searchRef} aria-label="Search members" placeholder="Search members" value={query} onValueChange={(value) => refine(() => setQuery(value))} />
          <Stack direction="row" gap="xs" align="center" wrap>
            {filterChip("Role")}
            {filterChip("Status")}
            {roleFilter.length > 0 && statusFilter.length > 0 ? <Button level="tertiary" onClick={() => { refine(() => { setRoleFilter([]); setStatusFilter([]); }); searchRef.current?.focus(); }}>Clear all</Button> : null}
          </Stack>
        </Grid>

        {phone ? (
          // Phone: the same page of members as a List (role over the status at the end); a row opens its actions.
          rows.length ? (
            <List ref={listRef} aria-label="Team members">
              {rows.map((row) => (
                <ListItem key={row.id} title={row.id === ME ? \`\${row.name} (you)\` : row.name} selected={acting?.id === row.id} onClick={() => setActing(row)}
                  // A long email breaks onto a second line instead of running out of the row (it is the member's only ID here).
                  caption={<Text as="span" textStyle="Body/Small/Regular" tone="light" style={{ overflowWrap: "anywhere" }}>{row.email}</Text>}
                  leading={<Avatar size="md" theme={row.theme} background="subtle" src={row.photo} alt="">{initials(row.name)}</Avatar>}
                  trailing={(
                    <Stack gap="2xs" align="end">
                      <Text as="span" textStyle="Body/Small/Regular" tone="base">{row.role}</Text>
                      <Badge size="sm" theme={statusTheme[row.status]} background="subtle">{row.status}</Badge>
                    </Stack>
                  )} />
              ))}
            </List>
          ) : empty
        ) : (
          <Table ref={tableRef} aria-label="Team members" rows={rows} getRowId={(row) => row.id} columns={columns}
            sort={sort} onSortChange={(next) => { setSort(next); setPage(1); }}
            selectable selectedIds={selected} onSelectionChange={setSelected} empty={empty}
            // Figma Popover/Bulk-Action under the table: Change role and Remove for the selection; you and the owner are
            // skipped (their names say so), and an action with nobody left to act on is disabled.
            bulkActions={() => {
              const skip = skipped.length ? \` (skips \${skipped.join(" and ")})\` : "";
              return [
                { id: "role", icon: "icon-user-edit-line", label: \`Change role for \${plural(pickedEditable.length, "member")}\${skip}\`, disabled: !pickedEditable.length, onClick: () => openRole(pickedEditable) },
                { id: "remove", icon: "icon-user-x-line", label: \`Remove \${plural(pickedEditable.length, "member")}\${skip}\`, disabled: !pickedEditable.length, onClick: () => openRemove(pickedEditable) },
              ];
            }} />
        )}

        {shown.length > 10 ? (
          <Stack direction="row" justify="end">
            <Pagination theme="inline" aria-label="Team members pages" page={current} total={shown.length} pageSize={pageSize} pageSizeOptions={[10, 25, 50]}
              onPageChange={(next) => { setPage(next); (tableRef.current ?? listRef.current)?.scrollIntoView({ block: "nearest" }); }}
              onPageSizeChange={(size) => { setPageSize(size); setPage(1); }} />
          </Stack>
        ) : null}
      </Stack>

      {/* Phone filters: picks keep the sheet open; Show closes it on the filtered list. */}
      <BottomSheet open={sheet !== null} onOpenChange={(open) => { if (!open) setSheet(null); }} title={sheet ?? "Filter"}
        primaryAction={{ label: \`Show \${plural(shown.length, "member")}\` }}>
        {sheet ? (
          <List aria-label={sheet}>
            {filters[sheet].options.map((option) => {
              const { values, setValues } = filters[sheet];
              const on = values.includes(option);
              return <ListItem key={option} title={option} selected={on} trailing={on ? <Icon name="icon-check-line" size="base" decorative /> : undefined}
                onClick={() => refine(() => setValues(toggle(values, option)))} />;
            })}
          </List>
        ) : null}
      </BottomSheet>
      {/* Phone: a member's actions (the row Menu's, without the locked ones). */}
      <ActionSheet title={acting?.name ?? "Member"} entries={acting ? rowActions(acting) : []} open={acting !== null} onOpenChange={(open) => { if (!open) setActing(null); }} />
      {/* Mobile layout: the account menu, the page's other actions and the rest of the navigation. */}
      <ActionSheet title="Linh Hoang" entries={accountItems} open={phoneSheet === "account"} onOpenChange={closePhoneSheet} />
      <ActionSheet title="Team members" open={phoneSheet === "actions"} onOpenChange={closePhoneSheet}
        entries={[{ id: "export", label: "Export member list", icon: "icon-download-01-line", onSelect: exportList }]} />
      <ActionSheet title="More" open={phoneSheet === "pages"} onOpenChange={closePhoneSheet}
        entries={morePages.map((item) => ({ ...item, onSelect: () => notInDemo(item.label) }))} />

      <ModalForm open={inviting} onOpenChange={setInviting} title="Invite members" onSubmit={invite.handleSubmit}
        description={\`\${plural(seatsLeft, "seat")} left on the \${workspace.plan} plan. Guests don't need one.\`}
        primaryAction={{ label: "Send invites" }} secondaryAction={{ label: "Cancel" }}>
        <InputField label="Email addresses" autoComplete="off" inputMode="email" placeholder="nhi.dang@dizai.studio"
          helpText="Separate addresses with commas" data-autofocus="" {...invite.field("emails")} />
        <FormFieldset legend="Role" kind="radio">
          {roleChoices.map((choice) => <RadioButton key={choice.value} label={choice.value} caption={choice.caption} {...invite.radioField("role", choice.value)} />)}
        </FormFieldset>
        <TextAreaField label="Personal message" labelOptional rows={3} maxLength={200} characterLimit placeholder="Welcome to the studio! Your first projects are waiting in Lumen." {...invite.field("message")} />
      </ModalForm>

      <ModalForm open={roleOpen} onOpenChange={setRoleOpen} title="Change role" onSubmit={roleForm.handleSubmit}
        description={roleTargets.length === 1 ? \`\${roleTargets[0].name} · \${roleTargets[0].email}\` : \`For \${nameList(roleTargets)}\`}
        primaryAction={{ label: "Change role" }} secondaryAction={{ label: "Cancel" }}>
        <FormFieldset legend="Role" kind="radio">
          {roleChoices.map((choice) => <RadioButton key={choice.value} label={choice.value} caption={choice.caption} {...roleForm.radioField("role", choice.value)} />)}
        </FormFieldset>
      </ModalForm>

      <Dialog open={removeOpen} onOpenChange={setRemoveOpen} theme="negative"
        title={removing.length === 1 ? \`Remove \${removing[0].name}?\` : \`Remove \${plural(removing.length, "member")}?\`}
        description={\`\${nameList(removing)} \${removing.length === 1 ? "loses" : "lose"} access to \${workspace.name} right away. Their files and comments stay in the workspace.\`}
        primaryAction={{ label: removing.length === 1 ? "Remove member" : "Remove members", level: "danger", onClick: confirmRemove }}
        // Cancel takes the first focus, so a stray Enter can't remove anyone.
        secondaryAction={{ label: "Cancel", autoFocus: true, onClick: () => setRemoveOpen(false) }} />
    </AppShell>
  );
}
`,hs={name:`Đìzai Studio`,initial:`Đ`,domain:`dizai.studio`},gs={photo:null,name:`Khoa Dang`,email:`khoa.dang@dizai.studio`,timezone:`Asia/Ho_Chi_Minh`},_s={photo:`photo`,name:`name`,email:`email`,timezone:`time zone`},vs=[{value:`America/Los_Angeles`,label:`(GMT−7) Los Angeles`},{value:`America/New_York`,label:`(GMT−4) New York`},{value:`Europe/London`,label:`(GMT+1) London`},{value:`Europe/Berlin`,label:`(GMT+2) Berlin`},{value:`Asia/Ho_Chi_Minh`,label:`(GMT+7) Ho Chi Minh City`},{value:`Asia/Singapore`,label:`(GMT+8) Singapore`},{value:`Asia/Tokyo`,label:`(GMT+9) Tokyo`},{value:`Australia/Sydney`,label:`(GMT+10) Sydney`}],ys=[{id:`mentions`,label:`Mentions and replies`,caption:`When someone mentions you or replies to your comment`},{id:`projects`,label:`Project activity`,caption:`New files, comments and status changes in projects you follow`},{id:`digest`,label:`Weekly digest`,caption:`A summary of your projects every Monday morning`},{id:`news`,label:`Product news`,caption:`New features and tips, about once a month`}],bs=[{label:`At least 10 characters`,test:e=>e.length>=10},{label:`An uppercase and a lowercase letter`,test:e=>/[A-Z]/.test(e)&&/[a-z]/.test(e)},{label:`A number`,test:e=>/\d/.test(e)}],xs=`JBSW Y3DP EHPK 3PXP`,Ss=[{id:`sign-in`,title:`New sign-in from Chrome on Windows`,caption:`Hanoi, Vietnam · 9:12 am`,icon:`icon-monitor-01-line`},{id:`joined`,title:`Quynh Nhu Le joined the workspace`,caption:`Yesterday at 4:12 pm`,icon:`icon-user-check-line`},{id:`seats`,title:`Your plan is almost full`,caption:`51 of 60 seats in use · Monday at 9:00 am`,icon:`icon-users-line`}],Cs=[{items:[{id:`home`,label:`Home`,icon:`icon-home-03-line`},{id:`projects`,label:`Projects`,icon:`icon-folder-line`},{id:`reports`,label:`Reports`,icon:`icon-bar-chart-01-line`}]},{label:`Admin`,items:[{id:`members`,label:`Team members`,icon:`icon-users-line`},{id:`billing`,label:`Billing`,icon:`icon-credit-card-line`},{id:`security`,label:`Security`,icon:`icon-shield-tick-line`},{id:`settings`,label:`Settings`,icon:`icon-settings-01-line`}]}],ws=e=>new Promise(t=>setTimeout(t,e)),Ts=[`linh.hoang@dizai.studio`,`alex.duong@dizai.studio`,`bao.nguyen@dizai.studio`],Es=async e=>(await ws(800),!Ts.includes(e.email)),Ds=async(e,t)=>(await ws(900),e.length>=8),Os=e=>ws(800),ks=()=>ws(1200),As=/^[^@\s]+@[^@\s]+\.[^@\s]+$/,js=e=>{let t=e.trim().split(/\s+/);return`${t[0][0]??``}${t.length>1?t.at(-1)[0]:``}`.toUpperCase()},Ms=e=>e.length<=2?e.join(` and `):`${e.slice(0,-1).join(`, `)} and ${e.at(-1)}`,Ns=e=>e<1048576?`${Math.max(1,Math.round(e/1024))} KB`:`${(e/1024/1024).toFixed(1)} MB`,Ps=e=>e.normalize(`NFD`).replace(/[\u0300-\u036f]/g,``).replace(/[đĐ]/g,`d`).trim().toLowerCase();function Fs({children:e}){return Ne()?.layout===`mobile`?(0,Y.jsx)(j,{tone:`base`,children:e}):null}function Is({children:e}){return Ne()?.layout===`mobile`?null:e}function Ls({title:e,description:t,children:n}){let r=(0,J.useId)();return(0,Y.jsxs)(H,{as:`section`,"aria-labelledby":r,columns:{mobile:1,tablet:1,desktop:`minmax(0, 1fr) minmax(0, 2fr)`},rowGap:`md`,columnGap:`xl`,align:`start`,children:[(0,Y.jsxs)(M,{gap:`2xs`,children:[(0,Y.jsx)(V,{level:2,textStyle:`Heading/4`,id:r,children:e}),(0,Y.jsx)(j,{textStyle:`Body/Small/Regular`,tone:`base`,children:t})]}),n]})}function Rs(){let{toast:e}=re(),t=we()?.breakpoint===`mobile`,n=(0,J.useId)(),r=(0,J.useRef)(null),i=(0,J.useRef)(null),[o,c]=(0,J.useState)(gs),[d,m]=(0,J.useState)(!1),[g,_]=(0,J.useState)({mentions:!0,projects:!1,digest:!0,news:!1}),[v,te]=(0,J.useState)(`Jun 2, 2026`),[y,ne]=(0,J.useState)(!1),[b,x]=(0,J.useState)(!1),[w,E]=(0,J.useState)(!1),[D,ie]=(0,J.useState)(!1),[ae,oe]=(0,J.useState)(!1),[A,se]=(0,J.useState)(!1),[ue,P]=(0,J.useState)(``),[F,fe]=(0,J.useState)(!1),[pe,me]=(0,J.useState)(!1),[R,z]=(0,J.useState)(Ss.length),he=t=>e({title:`${t} isn't part of this demo`}),B=de({initialValues:gs,validate:e=>({name:e.name.trim()?void 0:`Enter your full name`,email:e.email.trim()?As.test(e.email.trim())?void 0:`Enter an email address like name@${hs.domain}`:`Enter your email address`}),onSubmit:async(t,{setError:n,reset:r})=>{let a={...t,name:t.name.trim(),email:t.email.trim().toLowerCase()};if(!await Es(a))return n(`email`,`Another member already uses this email`);let s=a.email!==o.email;c(a),m(!0),r(a),i.current?.focus(),e({title:`Profile saved`,children:s?`Confirm ${a.email} from the link we sent`:void 0})}}),V=B.values.photo,H=([e])=>{if(![`image/jpeg`,`image/png`].includes(e.type))return B.setError(`photo`,`Choose a JPG or PNG file`);if(e.size>2097152)return B.setError(`photo`,`Choose a photo up to 2 MB`);B.setValue(`photo`,{id:`${e.name}-${e.lastModified}`,name:e.name,size:Ns(e.size),state:`uploaded`,previewUrl:URL.createObjectURL(e)})},ve=Object.keys(_s).filter(e=>B.values[e]!==o[e]),ye=[`name`,`email`].filter(e=>B.fieldError(e)),be=ye.length?`Fix your ${Ms(ye.map(e=>_s[e]))} to save`:ve.length?`Unsaved changes to your ${Ms(ve.map(e=>_s[e]))}`:d?`All changes saved`:`No changes to save yet`,Se=(t,n)=>{_(e=>({...e,[t.id]:n})),e({id:`email-settings`,title:`${t.label} turned ${n?`on`:`off`}`})},U=de({initialValues:{current:``,next:``},validate:e=>({current:e.current?void 0:`Enter your current password`,next:e.next?bs.every(t=>t.test(e.next))?e.next===e.current?`Choose a password you don't use now`:void 0:`Meet every rule below`:`Enter a new password`}),onSubmit:async(t,{setError:n})=>{if(!await Ds(t.current,t.next))return n(`current`,`This doesn't match your current password`);ne(!1),te(`just now`),e({title:`Password changed`})}}),W=()=>{U.reset(),x(!1),ne(!0)},Ee=de({initialValues:{code:``},validate:e=>({code:/^\d{6}$/.test(e.code.replace(/\s/g,``))?void 0:`Enter the 6-digit code from your app`}),onSubmit:async t=>{await Os(t.code.replace(/\s/g,``)),E(!0),ie(!1),e({title:`2-step verification turned on`})}}),G=()=>{if(w)return oe(!0);Ee.reset(),ie(!0)},K=()=>{navigator.clipboard?.writeText(xs.replace(/\s/g,``)).catch(()=>void 0),e({title:`Setup key copied`})},Oe=()=>{P(``),se(!0)},Ae=async()=>{fe(!0),await ks(),fe(!1),se(!1),e({title:`Workspace deleted`,children:`${hs.name} is gone for every member`})},je=(0,Y.jsx)(Ge,{direction:`horizontal`,"aria-label":`Profile changes`,summary:(0,Y.jsx)(j,{ref:i,tabIndex:-1,as:`span`,textStyle:`Body/Small/Regular`,tone:`base`,role:`status`,children:be}),secondaryAction:{label:`Discard`,disabled:!B.isDirty||B.isSubmitting,onClick:()=>{B.reset(),i.current?.focus()}},primaryAction:{label:B.isSubmitting?`Saving…`:`Save changes`,type:`submit`,form:n,disabled:!B.isDirty||B.isSubmitting}});return(0,Y.jsxs)(C,{sidebar:(0,Y.jsx)(Le,{brand:(0,Y.jsxs)(M,{direction:`row`,gap:`xs`,align:`center`,children:[(0,Y.jsx)(L,{size:`sm`,shape:`square`,theme:`violet`,alt:``,children:hs.initial}),(0,Y.jsx)(j,{as:`span`,textStyle:`Body/Base/Bold`,children:hs.name})]}),sections:Cs,selectedId:`settings`,onItemClick:e=>{e.id!==`settings`&&he(e.label)}}),header:(0,Y.jsx)(a,{leading:(0,Y.jsx)(h,{master:!1,items:[{id:`admin`,label:`Admin`},{id:`settings`,label:`Settings`}],onNavigate:(e,t)=>{t.preventDefault(),e.id!==`settings`&&he(String(e.label))}}),actions:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(Ze,{icon:`icon-bell-01-line`,"aria-label":`Notifications`,count:R,"aria-expanded":pe,onClick:()=>{z(0),me(e=>!e)}}),(0,Y.jsx)(S,{align:`end`,trigger:(0,Y.jsx)(le,{name:o.name,src:o.photo?.previewUrl,theme:`neutral`}),items:[{id:`profile`,label:`Profile`,icon:`icon-user-circle-line`,onSelect:()=>r.current?.focus()},{type:`separator`},{id:`sign-out`,label:`Sign out`,icon:`icon-log-out-01-line`,onSelect:()=>he(`Signing out`)}]})]}),main:(0,Y.jsx)(I,{title:`Settings`,description:`Your account and the ${hs.name} workspace.`})}),topNavigation:(0,Y.jsx)(k,{type:`compact-alt`,title:`Settings`,leading:{icon:`icon-chevron-left-line-medium`,label:`Back`,onClick:()=>he(`Admin`)}}),actionBar:je,sidePanel:pe?(0,Y.jsx)(Ce,{type:`standard`,title:`Notifications`,open:!0,onOpenChange:me,children:(0,Y.jsx)(q,{"aria-label":`Notifications`,children:Ss.map(e=>(0,Y.jsx)(s,{title:e.title,caption:e.caption,leading:(0,Y.jsx)(_e,{icon:e.icon,background:`subtle`,size:`md`})},e.id))})}):void 0,children:[(0,Y.jsxs)(M,{gap:`xl`,fillChildren:!0,children:[(0,Y.jsxs)(Fs,{children:[`Your account and the `,hs.name,` workspace.`]}),(0,Y.jsx)(Ls,{title:`Profile`,description:`How you appear to the studio in projects, comments and mentions.`,children:(0,Y.jsx)(Ue,{children:(0,Y.jsxs)(u,{form:B,id:n,children:[(0,Y.jsxs)(M,{direction:`row`,wrap:!0,gap:`lg`,align:`center`,children:[(0,Y.jsx)(L,{size:`2xl`,theme:V?`photo`:`neutral`,background:`subtle`,src:V?.previewUrl,alt:``,children:js(B.values.name.trim()||o.name)}),(0,Y.jsx)(ge,{width:`fill`,minWidth:136,children:(0,Y.jsx)(xe,{label:`Profile photo`,type:`button`,buttonLabel:`Upload photo`,buttonSize:t?`md`:`sm`,accept:`image/jpeg,image/png`,helpText:`JPG or PNG, up to 2 MB`,thumbnail:`none`,files:V?[V]:[],onFilesAdd:H,error:B.fieldError(`photo`),onRemove:()=>B.setValue(`photo`,null)})})]}),(0,Y.jsxs)(M,{gap:`md`,children:[(0,Y.jsx)(p,{ref:r,label:`Full name`,autoComplete:`name`,...B.field(`name`)}),(0,Y.jsx)(p,{label:`Email`,type:`email`,autoComplete:`email`,helpText:B.values.email.trim().toLowerCase()===o.email?void 0:`We'll email a link to confirm it`,...B.field(`email`)}),(0,Y.jsx)(ee,{label:`Time zone`,options:vs,...B.selectField(`timezone`)})]})]})})}),(0,Y.jsx)(Ls,{title:`Notifications`,description:`What we email you about. Changes save right away.`,children:(0,Y.jsx)(Ue,{children:(0,Y.jsx)(ke,{legend:`Email me about`,kind:`toggle`,children:ys.map(e=>(0,Y.jsx)(De,{size:t?`lg`:`md`,label:e.label,caption:e.caption,checked:g[e.id],onCheckedChange:t=>Se(e,t)},e.id))})})}),(0,Y.jsx)(Ls,{title:`Sign-in and security`,description:`Your password and the second step that protects your account.`,children:(0,Y.jsx)(N,{theme:`shadow`,children:(0,Y.jsxs)(q,{"aria-label":`Sign-in methods`,children:[(0,Y.jsx)(s,{title:`Password`,caption:`Last changed ${v}`,onClick:W,leading:(0,Y.jsx)(_e,{icon:`icon-lock-01-line`,background:`subtle`,size:`md`}),trailing:(0,Y.jsx)(Re,{name:`icon-chevron-right-line`,decorative:!0})}),(0,Y.jsxs)(s,{title:`2-step verification`,onClick:G,leading:(0,Y.jsx)(_e,{icon:`icon-passcode-line`,background:`subtle`,size:`md`}),trailing:(0,Y.jsx)(Re,{name:`icon-chevron-right-line`,decorative:!0}),children:[(0,Y.jsxs)(M,{direction:`row`,gap:`xs`,align:`center`,wrap:!0,children:[(0,Y.jsx)(j,{as:`span`,textStyle:`Body/Base/Bold`,children:`2-step verification`}),(0,Y.jsx)(Ve,{size:`sm`,theme:w?`green`:`neutral`,background:`subtle`,children:w?`On`:`Off`})]}),(0,Y.jsx)(j,{as:`span`,textStyle:`Body/Small/Regular`,tone:`light`,children:w?`Codes come from your authenticator app`:`Add a code from your phone to each sign-in`})]})]})})}),(0,Y.jsx)(Ls,{title:`Danger zone`,description:`Actions here can't be undone.`,children:(0,Y.jsx)(Ue,{children:(0,Y.jsxs)(M,{gap:`md`,align:`start`,children:[(0,Y.jsxs)(j,{children:[`Deleting `,hs.name,` removes its projects, files and comments for everyone, and every member loses access.`]}),(0,Y.jsx)(f,{level:`danger-subtle`,startIcon:`icon-trash-line`,onClick:Oe,children:`Delete workspace`})]})})})]}),(0,Y.jsx)(Is,{children:je}),(0,Y.jsxs)(Me,{open:y,onOpenChange:ne,title:`Change password`,onSubmit:U.handleSubmit,description:`Other devices where you're signed in will sign out.`,primaryAction:{label:U.isSubmitting?`Changing…`:`Change password`,disabled:U.isSubmitting},secondaryAction:{label:`Cancel`},children:[(0,Y.jsx)(p,{label:`Current password`,type:`password`,autoComplete:`current-password`,"data-autofocus":``,...U.field(`current`)}),(0,Y.jsx)(p,{label:`New password`,type:b?`text`:`password`,autoComplete:`new-password`,...U.field(`next`),trailing:(0,Y.jsx)(ce,{icon:b?`icon-eye-off-line`:`icon-eye-line`,"aria-label":b?`Hide password`:`Show password`,onClick:()=>x(e=>!e)})}),(0,Y.jsx)(O,{children:bs.map(e=>(0,Y.jsx)(T,{label:e.label,state:U.values.next?e.test(U.values.next)?`success`:`wrong`:`default`},e.label))})]}),(0,Y.jsxs)(Me,{open:D,onOpenChange:ie,title:`Turn on 2-step verification`,onSubmit:Ee.handleSubmit,description:`Add ${hs.name} to your authenticator app with this key, then enter the code the app shows.`,primaryAction:{label:Ee.isSubmitting?`Turning on…`:`Turn on`,disabled:Ee.isSubmitting},secondaryAction:{label:`Cancel`},children:[(0,Y.jsx)(Je,{layout:`stacked`,items:[{term:`Setup key`,description:(0,Y.jsx)(j,{as:`span`,textStyle:`Body/Code/Regular`,children:xs}),action:(0,Y.jsx)(l,{appearance:`flat`,level:`primary`,size:`sm`,"aria-label":`Copy setup key`,icon:`icon-copy-line`,onClick:K})}]}),(0,Y.jsx)(p,{label:`6-digit code`,inputMode:`numeric`,autoComplete:`one-time-code`,placeholder:`123456`,"data-autofocus":``,...Ee.field(`code`)})]}),(0,Y.jsx)(Te,{open:ae,onOpenChange:oe,theme:`warning`,title:`Turn off 2-step verification?`,description:`Signing in will only need your password, so a leaked password is enough to get in.`,primaryAction:{label:`Turn off`,onClick:()=>{E(!1),oe(!1),e({title:`2-step verification turned off`})}},secondaryAction:{label:`Cancel`,autoFocus:!0}}),(0,Y.jsx)(Te,{open:A,onOpenChange:e=>{F||se(e)},dismissible:!F,theme:`negative`,title:`Delete ${hs.name}?`,description:`Its projects, files and comments are deleted for everyone, and every member loses access. You can't undo this.`,primaryAction:{label:F?`Deleting…`:`Delete workspace`,level:`danger`,disabled:F||Ps(ue)!==Ps(hs.name),onClick:Ae},secondaryAction:{label:`Cancel`,autoFocus:!0,disabled:F},children:(0,Y.jsx)(p,{label:`Type “${hs.name}” to confirm`,autoComplete:`off`,value:ue,onValueChange:P,readOnly:F})})]})}var zs={name:`Đìzai Studio`,domain:`dizai.studio`,logo:nt},Bs=e=>new Promise(t=>setTimeout(t,e));async function Vs(e,t){if(await Bs(900),t.length<8)throw Error(`Check both and try again, or reset your password.`)}var Hs=e=>Bs(900),Us=e=>Bs(900),Ws=/^[^@\s]+@[^@\s]+\.[^@\s]+$/,Gs=e=>e.trim()?Ws.test(e.trim())?void 0:`Enter an email address like name@${zs.domain}`:`Enter your work email`;function Ks(){let{toast:e}=re(),t=we()?.breakpoint===`mobile`,[n,r]=(0,J.useState)(`sign-in`),[i,a]=(0,J.useState)(!1),[o,s]=(0,J.useState)(!1),[c,l]=(0,J.useState)(!1),d=(0,J.useRef)(null),m=(0,J.useRef)(null),h=(0,J.useRef)(null),g=(0,J.useRef)(null),_=e=>{r(e),requestAnimationFrame(()=>g.current?.focus())},v=de({initialValues:{email:``,password:``},validate:e=>({email:Gs(e.email),password:e.password?void 0:`Enter your password`}),onSubmit:async t=>{await Vs(t.email.trim(),t.password),e({title:`Signed in`,children:`Welcome back to ${zs.name}.`})}}),{submitError:ee}=v;(0,J.useEffect)(()=>{ee&&m.current?.select()},[ee]);let te=de({initialValues:{email:``},validate:e=>({email:Gs(e.email)}),onSubmit:async e=>{await Hs(e.email.trim()),_(`sent`)}}),y=()=>{te.reset({email:v.values.email.trim()}),_(`reset`)},ne=()=>{n===`sent`?v.reset({email:te.values.email.trim(),password:``}):v.setValue(`email`,te.values.email),_(`sign-in`)},x=async()=>{let t=v.values.email.trim();if(Gs(t)){v.setError(`email`,`Enter your work email to continue with SSO`),d.current?.focus();return}s(!0),await Us(t),s(!1),e({title:`Signed in with SSO`,children:`Welcome back to ${zs.name}.`})},S=async()=>{l(!0),await Hs(te.values.email.trim()),(0,rt.flushSync)(()=>l(!1)),h.current?.focus(),e({title:`Reset link sent`,children:`A new link is on its way to ${te.values.email.trim()}.`})},C=t=>n=>{n.preventDefault(),e({title:`${t} isn't part of this demo`})},w=v.isSubmitting||o,T={"sign-in":{title:`Sign in to ${zs.name}`,description:`Welcome back to your HR workspace.`},reset:{title:`Reset your password`,description:`Enter your work email and we'll send you a link to set a new one.`},sent:{title:`Check your email`,description:(0,Y.jsxs)(Y.Fragment,{children:[`We sent a reset link to `,(0,Y.jsx)(j,{as:`span`,textStyle:`Body/Base/Bold`,children:te.values.email.trim()}),`. It works for 30 minutes.`]})}}[n],E=(0,Y.jsxs)(M,{gap:`xl`,children:[(0,Y.jsxs)(M,{gap:`md`,align:`center`,children:[(0,Y.jsx)(L,{size:`lg`,shape:`square`,theme:`photo`,src:zs.logo,alt:``}),(0,Y.jsxs)(M,{gap:`xs`,children:[(0,Y.jsx)(V,{level:1,align:`center`,ref:g,tabIndex:-1,children:T.title}),(0,Y.jsx)(j,{tone:`base`,align:`center`,children:T.description})]})]}),n===`sign-in`?(0,Y.jsxs)(M,{gap:`lg`,children:[(0,Y.jsxs)(u,{form:v,children:[v.submitError?(0,Y.jsx)(Se,{theme:`negative`,title:`Wrong email or password`,action:{label:`Reset password`,onClick:y},children:v.submitError}):null,(0,Y.jsxs)(M,{gap:`md`,children:[(0,Y.jsx)(M,{direction:`row`,fillChildren:!0,width:`fill`,children:(0,Y.jsx)(p,{ref:d,label:`Work email`,type:`email`,autoComplete:`email`,placeholder:`name@${zs.domain}`,size:`lg`,...v.field(`email`)})}),(0,Y.jsx)(p,{ref:m,label:`Password`,type:i?`text`:`password`,autoComplete:`current-password`,size:`lg`,labelAction:(0,Y.jsx)(b,{href:`/forgot-password`,onClick:e=>{e.preventDefault(),y()},children:`Forgot password?`}),trailing:(0,Y.jsx)(ce,{size:`lg`,icon:i?`icon-eye-off-line`:`icon-eye-line`,"aria-label":i?`Hide password`:`Show password`,onClick:()=>a(e=>!e)}),...v.field(`password`)})]}),(0,Y.jsx)(M,{align:`stretch`,children:(0,Y.jsx)(f,{level:`primary`,size:`lg`,type:`submit`,disabled:w,children:v.isSubmitting?`Signing in…`:`Sign in`})})]}),(0,Y.jsxs)(M,{direction:`row`,gap:`sm`,align:`center`,children:[(0,Y.jsx)(z,{decorative:!0}),(0,Y.jsx)(j,{as:`span`,textStyle:`Caption/Regular`,tone:`light`,children:`or`}),(0,Y.jsx)(z,{decorative:!0})]}),(0,Y.jsx)(M,{align:`stretch`,children:(0,Y.jsx)(f,{level:`tertiary`,size:`lg`,startIcon:`icon-key-line`,disabled:w,onClick:x,children:o?`Redirecting…`:`Continue with SSO`})}),(0,Y.jsxs)(j,{textStyle:`Body/Small/Regular`,tone:`base`,align:`center`,children:[`New to `,zs.name,`? `,(0,Y.jsx)(b,{href:`/sign-up`,underline:`always`,onClick:C(`Sign-up`),children:`Create an account`})]})]}):n===`reset`?(0,Y.jsxs)(u,{form:te,children:[(0,Y.jsx)(p,{label:`Work email`,type:`email`,autoComplete:`email`,placeholder:`name@${zs.domain}`,size:`lg`,...te.field(`email`)}),(0,Y.jsxs)(M,{gap:`sm`,align:`stretch`,children:[(0,Y.jsx)(f,{level:`primary`,size:`lg`,type:`submit`,disabled:te.isSubmitting,children:te.isSubmitting?`Sending…`:`Send reset link`}),(0,Y.jsx)(f,{level:`tertiary`,size:`lg`,disabled:te.isSubmitting,onClick:ne,children:`Back to sign in`})]})]}):(0,Y.jsxs)(M,{gap:`sm`,align:`stretch`,children:[(0,Y.jsx)(f,{level:`primary`,size:`lg`,disabled:c,onClick:ne,children:`Back to sign in`}),(0,Y.jsx)(f,{ref:h,level:`tertiary`,size:`lg`,disabled:c,onClick:S,children:c?`Sending…`:`Resend link`})]})]});return(0,Y.jsx)(R,{maxWidth:`sm`,children:(0,Y.jsxs)(M,{gap:`lg`,justify:t?`start`:`center`,paddingY:t?`2xl`:`xl`,style:{minHeight:`100cqh`,boxSizing:`border-box`},children:[t?E:(0,Y.jsx)(Ue,{theme:`default`,children:(0,Y.jsx)(M,{justify:`center`,width:`fill`,direction:`row`,children:(0,Y.jsx)(ge,{padding:`xl`,paddingX:`none`,width:`fill`,maxWidth:400,children:E})})}),n===`sign-in`?(0,Y.jsxs)(j,{textStyle:`Caption/Regular`,tone:`light`,align:`center`,children:[`By signing in, you agree to the `,(0,Y.jsx)(b,{href:`/terms`,tone:`inherit`,onClick:C(`Terms of service`),children:`Terms of service`}),` and`,` `,(0,Y.jsx)(b,{href:`/privacy`,tone:`inherit`,onClick:C(`Privacy policy`),children:`Privacy policy`}),`.`]}):null]})})}var qs=`/**
 * Template: sign in. Copy it into your app, point the links at your routes and replace the three auth calls.
 * Render it inside your app's <ZenProvider>. Uses only @zen-ds/react components, no custom CSS.
 *
 * - Sign in: work email and password (with Show password), checked when a field is left and on submit. The button reads
 *   "Signing in…" while the request runs; wrong credentials bring up a Negative InlineMessage above the fields and
 *   select the password for the retry.
 * - Continue with SSO finds the company's identity provider from the work email, so it asks for the email first.
 * - Forgot password? opens the reset view with the email carried over; Send reset link leads to "Check your email".
 * - A centred Surface card on the Canvas; phones drop the card and keep the same order.
 */
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { flushSync } from "react-dom";
import {
  Avatar,
  Box,
  Button,
  Card,
  Container,
  Divider,
  Form,
  Heading,
  InlineMessage,
  InputField,
  InputLeadingTrailing,
  Link,
  Stack,
  Text,
  useFormState,
  useToast,
  useZen,
} from "@zen-ds/react";
import workspaceLogo from "./hr/assets/workspace-logo.png";

/* ── Sample data and auth stand-ins: replace with your own ─────────────── */
const workspace = { name: "Đìzai Studio", domain: "dizai.studio", logo: workspaceLogo };

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));
/** Your sign-in call. In this demo any password shorter than 8 characters is wrong. */
async function signIn(_email: string, password: string) {
  await wait(900);
  if (password.length < 8) throw new Error("Check both and try again, or reset your password.");
}
/** Your reset-link call. */
const sendResetLink = (_email: string) => wait(900);
/** Your SSO redirect: it looks up the identity provider of the email's domain. */
const startSso = (_email: string) => wait(900);

const emailPattern = /^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$/;
/** The work-email check both forms share. */
const checkEmail = (email: string) =>
  !email.trim() ? "Enter your work email" : emailPattern.test(email.trim()) ? undefined : \`Enter an email address like name@\${workspace.domain}\`;

type View = "sign-in" | "reset" | "sent";

export function SignInTemplate() {
  const { toast } = useToast();
  const phone = useZen()?.breakpoint === "mobile";
  const [view, setView] = useState<View>("sign-in");
  const [passwordShown, setPasswordShown] = useState(false);
  const [redirecting, setRedirecting] = useState(false);
  const [resending, setResending] = useState(false);
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const resendRef = useRef<HTMLButtonElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  /** Switch views and move focus to the new title, so screen readers announce it. */
  const go = (next: View) => {
    setView(next);
    requestAnimationFrame(() => titleRef.current?.focus());
  };

  const signInForm = useFormState({
    initialValues: { email: "", password: "" },
    validate: (values) => ({ email: checkEmail(values.email), password: values.password ? undefined : "Enter your password" }),
    onSubmit: async (values) => {
      await signIn(values.email.trim(), values.password);
      toast({ title: "Signed in", children: \`Welcome back to \${workspace.name}.\` });
    },
  });
  // Wrong credentials: the message above the fields says why, and the password is selected for the retry (the Sign in
  // button was disabled while the request ran, so focus would otherwise fall back to the page).
  const { submitError } = signInForm;
  useEffect(() => { if (submitError) passwordRef.current?.select(); }, [submitError]);
  const resetForm = useFormState({
    initialValues: { email: "" },
    validate: (values) => ({ email: checkEmail(values.email) }),
    onSubmit: async (values) => {
      await sendResetLink(values.email.trim());
      go("sent");
    },
  });

  const openReset = () => {
    resetForm.reset({ email: signInForm.values.email.trim() });
    go("reset");
  };
  const backToSignIn = () => {
    // After a reset link the old attempt is over: keep the email, clear the password and the error.
    if (view === "sent") signInForm.reset({ email: resetForm.values.email.trim(), password: "" });
    else signInForm.setValue("email", resetForm.values.email);
    go("sign-in");
  };
  const continueWithSso = async () => {
    const email = signInForm.values.email.trim();
    if (checkEmail(email)) {
      signInForm.setError("email", "Enter your work email to continue with SSO");
      emailRef.current?.focus();
      return;
    }
    setRedirecting(true);
    await startSso(email);
    setRedirecting(false);
    toast({ title: "Signed in with SSO", children: \`Welcome back to \${workspace.name}.\` });
  };
  const resend = async () => {
    setResending(true);
    await sendResetLink(resetForm.values.email.trim());
    // The button is enabled again before it takes focus back.
    flushSync(() => setResending(false));
    resendRef.current?.focus();
    toast({ title: "Reset link sent", children: \`A new link is on its way to \${resetForm.values.email.trim()}.\` });
  };
  /** Sign-up and legal pages are routes of your app; this demo only names them. */
  const notInDemo = (label: string) => (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    toast({ title: \`\${label} isn't part of this demo\` });
  };

  const busy = signInForm.isSubmitting || redirecting;
  const header = {
    "sign-in": { title: \`Sign in to \${workspace.name}\`, description: "Welcome back to your HR workspace." },
    reset: { title: "Reset your password", description: "Enter your work email and we'll send you a link to set a new one." },
    sent: {
      title: "Check your email",
      description: <>We sent a reset link to <Text as="span" textStyle="Body/Base/Bold">{resetForm.values.email.trim()}</Text>. It works for 30 minutes.</>,
    },
  }[view];

  const card = (
    <Stack gap="xl">
      <Stack gap="md" align="center">
        <Avatar size="lg" shape="square" theme="photo" src={workspace.logo} alt="" />
        <Stack gap="xs">
          <Heading level={1} align="center" ref={titleRef} tabIndex={-1}>{header.title}</Heading>
          <Text tone="base" align="center">{header.description}</Text>
        </Stack>
      </Stack>

      {view === "sign-in" ? (
        <Stack gap="lg">
          <Form form={signInForm}>
            {signInForm.submitError ? (
              <InlineMessage theme="negative" title="Wrong email or password" action={{ label: "Reset password", onClick: openReset }}>
                {signInForm.submitError}
              </InlineMessage>
            ) : null}
            <Stack gap="md">
              <Stack direction="row" fillChildren width="fill">
                <InputField ref={emailRef} label="Work email" type="email" autoComplete="email" placeholder={\`name@\${workspace.domain}\`} size="lg"
                  {...signInForm.field("email")} />
              </Stack>
              <InputField ref={passwordRef} label="Password" type={passwordShown ? "text" : "password"} autoComplete="current-password" size="lg"
                labelAction={<Link href="/forgot-password" onClick={(event) => { event.preventDefault(); openReset(); }}>Forgot password?</Link>}
                trailing={<InputLeadingTrailing size="lg" icon={passwordShown ? "icon-eye-off-line" : "icon-eye-line"}
                  aria-label={passwordShown ? "Hide password" : "Show password"} onClick={() => setPasswordShown((shown) => !shown)} />}
                {...signInForm.field("password")} />
            </Stack>
            <Stack align="stretch">
              <Button level="primary" size="lg" type="submit" disabled={busy}>{signInForm.isSubmitting ? "Signing in…" : "Sign in"}</Button>
            </Stack>
          </Form>

          <Stack direction="row" gap="sm" align="center">
            <Divider decorative />
            <Text as="span" textStyle="Caption/Regular" tone="light">or</Text>
            <Divider decorative />
          </Stack>
          <Stack align="stretch">
            <Button level="tertiary" size="lg" startIcon="icon-key-line" disabled={busy} onClick={continueWithSso}>
              {redirecting ? "Redirecting…" : "Continue with SSO"}
            </Button>
          </Stack>
          <Text textStyle="Body/Small/Regular" tone="base" align="center">
            New to {workspace.name}? <Link href="/sign-up" underline="always" onClick={notInDemo("Sign-up")}>Create an account</Link>
          </Text>
        </Stack>
      ) : view === "reset" ? (
        <Form form={resetForm}>
          <InputField label="Work email" type="email" autoComplete="email" placeholder={\`name@\${workspace.domain}\`} size="lg" {...resetForm.field("email")} />
          <Stack gap="sm" align="stretch">
            <Button level="primary" size="lg" type="submit" disabled={resetForm.isSubmitting}>{resetForm.isSubmitting ? "Sending…" : "Send reset link"}</Button>
            <Button level="tertiary" size="lg" disabled={resetForm.isSubmitting} onClick={backToSignIn}>Back to sign in</Button>
          </Stack>
        </Form>
      ) : (
        <Stack gap="sm" align="stretch">
          <Button level="primary" size="lg" disabled={resending} onClick={backToSignIn}>Back to sign in</Button>
          <Button ref={resendRef} level="tertiary" size="lg" disabled={resending} onClick={resend}>{resending ? "Sending…" : "Resend link"}</Button>
        </Stack>
      )}
    </Stack>
  );

  return (
    <Container maxWidth="sm">
      {/* Fills the screen and centres the card: 100cqh is the viewport height in an app (the frame's height in a size container). */}
      <Stack gap="lg" justify={phone ? "start" : "center"} paddingY={phone ? "2xl" : "xl"} style={{ minHeight: "100cqh", boxSizing: "border-box" }}>
        {/* No Sidebar sets an elevation here, so the card takes the default pairing: a flat Surface on the Canvas, no
            border and no shadow (usage rules §16; on a phone the form stands on the page). */}
        {phone ? card : <Card theme="default"><Stack justify="center" width="fill" direction="row"><Box padding="xl" paddingX="none" width="fill" maxWidth={400}>{card}</Box></Stack></Card>}

        {view === "sign-in" ? (
          <Text textStyle="Caption/Regular" tone="light" align="center">
            By signing in, you agree to the <Link href="/terms" tone="inherit" onClick={notInDemo("Terms of service")}>Terms of service</Link> and{" "}
            <Link href="/privacy" tone="inherit" onClick={notInDemo("Privacy policy")}>Privacy policy</Link>.
          </Text>
        ) : null}
      </Stack>
    </Container>
  );
}
`,Js=`/**
 * Template: settings (a workspace owner's account and workspace). Copy it into your app and replace the sample data and
 * the calls. Render it inside your app's <ZenProvider>. Uses only @zen-ds/react components, no custom CSS.
 *
 * - Annotated sections: each title and its one-line description on the left, the settings in a Card on the right
 *   (stacked on phones).
 * - Profile: photo (FileUpload + Avatar preview), full name, email and time zone in a Form validated by useFormState.
 *   The Save bar (an ActionBar that sticks to the bottom of the page; the phone shell pins it as its actionBar) stays
 *   disabled until something changes and says why.
 * - Notifications: Toggles outside the Form; each one saves at once and confirms in a Toast.
 * - Sign-in and security: the password row opens Change password (a ModalForm with live rules); the 2-step verification
 *   row opens its setup ModalForm, or a Dialog to turn it off.
 * - Danger zone: Delete workspace opens a negative Dialog that asks for the workspace name.
 * - The frame is AppShell's Sidebar pattern: the header's top row holds the trail and the utilities (Notifications, the
 *   account menu) and its Main row the PageHeader. Under 1024px it draws the mobile pattern: a compact TopNavigation
 *   with Back (to Admin) and the Save bar pinned at the bottom.
 */
import { useId, useRef, useState, type ReactNode } from "react";
import {
  ActionBar,
  AppShell,
  AppShellAccount,
  AppShellAction,
  AppShellHeader,
  Avatar,
  Badge,
  Box,
  Breadcrumbs,
  Button,
  Card,
  DescriptionList,
  Dialog,
  DockIcon,
  FileUpload,
  Form,
  FormFieldset,
  Grid,
  Heading,
  Icon,
  IconButton,
  InputConditionItem,
  InputConditions,
  InputField,
  InputLeadingTrailing,
  List, ListBox,
  ListItem,
  Menu,
  ModalForm,
  PageHeader,
  SelectField,
  SidePanel,
  Sidebar,
  Stack,
  Text,
  Toggle,
  TopNavigation,
  useAppShell,
  useFormState,
  useToast,
  useZen,
  type IconName,
  type SidebarSection,
  type UploaderFile,
} from "@zen-ds/react";

/* ── Sample data: replace with your own ─────────────────────────────── */
const workspace = { name: "Đìzai Studio", initial: "Đ", domain: "dizai.studio" };

/** The signed-in owner's saved profile. Only the owner can delete the workspace. */
type Profile = { photo: UploaderFile | null; name: string; email: string; timezone: string };
const savedProfile: Profile = { photo: null, name: "Khoa Dang", email: "khoa.dang@dizai.studio", timezone: "Asia/Ho_Chi_Minh" };
/** How the Save bar names each field. */
const fieldNames: Record<keyof Profile, string> = { photo: "photo", name: "name", email: "email", timezone: "time zone" };

/** Offsets as of Sep 30, 2026 (daylight saving time north of the equator). */
const timeZones = [
  { value: "America/Los_Angeles", label: "(GMT−7) Los Angeles" },
  { value: "America/New_York", label: "(GMT−4) New York" },
  { value: "Europe/London", label: "(GMT+1) London" },
  { value: "Europe/Berlin", label: "(GMT+2) Berlin" },
  { value: "Asia/Ho_Chi_Minh", label: "(GMT+7) Ho Chi Minh City" },
  { value: "Asia/Singapore", label: "(GMT+8) Singapore" },
  { value: "Asia/Tokyo", label: "(GMT+9) Tokyo" },
  { value: "Australia/Sydney", label: "(GMT+10) Sydney" },
];

type EmailSetting = "mentions" | "projects" | "digest" | "news";
const emailSettings: Array<{ id: EmailSetting; label: string; caption: string }> = [
  { id: "mentions", label: "Mentions and replies", caption: "When someone mentions you or replies to your comment" },
  { id: "projects", label: "Project activity", caption: "New files, comments and status changes in projects you follow" },
  { id: "digest", label: "Weekly digest", caption: "A summary of your projects every Monday morning" },
  { id: "news", label: "Product news", caption: "New features and tips, about once a month" },
];

const passwordRules = [
  { label: "At least 10 characters", test: (value: string) => value.length >= 10 },
  { label: "An uppercase and a lowercase letter", test: (value: string) => /[A-Z]/.test(value) && /[a-z]/.test(value) },
  { label: "A number", test: (value: string) => /\\d/.test(value) },
];
/** The key your server generates for the authenticator app. */
const setupKey = "JBSW Y3DP EHPK 3PXP";

type Notice = { id: string; title: string; caption: string; icon: IconName };
const notices: Notice[] = [
  { id: "sign-in", title: "New sign-in from Chrome on Windows", caption: "Hanoi, Vietnam · 9:12 am", icon: "icon-monitor-01-line" },
  { id: "joined", title: "Quynh Nhu Le joined the workspace", caption: "Yesterday at 4:12 pm", icon: "icon-user-check-line" },
  { id: "seats", title: "Your plan is almost full", caption: "51 of 60 seats in use · Monday at 9:00 am", icon: "icon-users-line" },
];

const nav: SidebarSection[] = [
  { items: [
    { id: "home", label: "Home", icon: "icon-home-03-line" },
    { id: "projects", label: "Projects", icon: "icon-folder-line" },
    { id: "reports", label: "Reports", icon: "icon-bar-chart-01-line" },
  ] },
  { label: "Admin", items: [
    { id: "members", label: "Team members", icon: "icon-users-line" },
    { id: "billing", label: "Billing", icon: "icon-credit-card-line" },
    { id: "security", label: "Security", icon: "icon-shield-tick-line" },
    { id: "settings", label: "Settings", icon: "icon-settings-01-line" },
  ] },
];

/* ── Your API calls (stand-ins) ─────────────────────────────────────── */
const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));
/** Resolves false when another member already uses the email (in this demo: Linh, Alex and Bao). */
const takenEmails = ["linh.hoang@dizai.studio", "alex.duong@dizai.studio", "bao.nguyen@dizai.studio"];
const saveProfile = async (profile: Profile) => { await wait(800); return !takenEmails.includes(profile.email); };
/** Resolves false when the current password is wrong (in this demo: shorter than 8 characters). */
const changePassword = async (current: string, _next: string) => { await wait(900); return current.length >= 8; };
const turnOnTwoStep = (_code: string) => wait(800);
const deleteWorkspace = () => wait(1200);

/* ── Helpers ─────────────────────────────────────────────────────────── */
const EMAIL = /^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$/;
/** Avatar text: two initials ("Khoa Dang" → "KD"). */
const initials = (name: string) => { const parts = name.trim().split(/\\s+/); return \`\${parts[0][0] ?? ""}\${parts.length > 1 ? parts.at(-1)![0] : ""}\`.toUpperCase(); };
const listOf = (items: string[]) => (items.length <= 2 ? items.join(" and ") : \`\${items.slice(0, -1).join(", ")} and \${items.at(-1)}\`);
const fileSize = (bytes: number) => (bytes < 1024 * 1024 ? \`\${Math.max(1, Math.round(bytes / 1024))} KB\` : \`\${(bytes / 1024 / 1024).toFixed(1)} MB\`);
/** "Đìzai Studio" and "dizai studio" match: people shouldn't need a Vietnamese keyboard to confirm. */
const plain = (text: string) => text.normalize("NFD").replace(/[\\u0300-\\u036f]/g, "").replace(/[đĐ]/g, "d").trim().toLowerCase();

/** The PageHeader's description where the shell draws its mobile pattern: the TopNavigation shows the title only, so the
 * description opens the page instead. */
function MobileIntro({ children }: { children: ReactNode }) {
  return useAppShell()?.layout === "mobile" ? <Text tone="base">{children}</Text> : null;
}
/** The desktop's Save bar, at the end of the page: the mobile shell pins the same bar as its actionBar instead. */
function DesktopOnly({ children }: { children: ReactNode }) {
  return useAppShell()?.layout === "mobile" ? null : children;
}

/** Annotated layout: the section's title and description on the left, its settings on the right (stacked on phones). */
function SettingsSection({ title, description, children }: { title: string; description: string; children: ReactNode }) {
  const titleId = useId();
  return (
    <Grid as="section" aria-labelledby={titleId} columns={{ mobile: 1, tablet: 1, desktop: "minmax(0, 1fr) minmax(0, 2fr)" }} rowGap="md" columnGap="xl" align="start">
      <Stack gap="2xs">
        <Heading level={2} textStyle="Heading/4" id={titleId}>{title}</Heading>
        <Text textStyle="Body/Small/Regular" tone="base">{description}</Text>
      </Stack>
      {children}
    </Grid>
  );
}

export function SettingsFormTemplate() {
  const { toast } = useToast();
  const phone = useZen()?.breakpoint === "mobile";
  const formId = useId();
  const nameRef = useRef<HTMLInputElement>(null);
  // Save and Discard turn off once used, so focus moves to the bar's status line (it says what happened) instead of
  // dropping to <body> with the disabled button.
  const statusRef = useRef<HTMLElement>(null);
  const [saved, setSaved] = useState(savedProfile);
  const [savedOnce, setSavedOnce] = useState(false);
  const [emailPrefs, setEmailPrefs] = useState<Record<EmailSetting, boolean>>({ mentions: true, projects: false, digest: true, news: false });
  const [passwordChanged, setPasswordChanged] = useState("Jun 2, 2026");
  const [passwordOpen, setPasswordOpen] = useState(false);
  const [passwordShown, setPasswordShown] = useState(false);
  const [twoStep, setTwoStep] = useState(false);
  const [twoStepOpen, setTwoStepOpen] = useState(false);
  const [turnOffOpen, setTurnOffOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [typedName, setTypedName] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [inboxOpen, setInboxOpen] = useState(false);
  const [unread, setUnread] = useState(notices.length);

  const notInDemo = (label: string) => toast({ title: \`\${label} isn't part of this demo\` });

  /* ── Profile: saved with the Save bar ── */
  const profile = useFormState({
    initialValues: savedProfile,
    validate: (values) => ({
      name: values.name.trim() ? undefined : "Enter your full name",
      email: !values.email.trim() ? "Enter your email address"
        : EMAIL.test(values.email.trim()) ? undefined : \`Enter an email address like name@\${workspace.domain}\`,
    }),
    onSubmit: async (values, { setError, reset }) => {
      const next = { ...values, name: values.name.trim(), email: values.email.trim().toLowerCase() };
      if (!(await saveProfile(next))) return setError("email", "Another member already uses this email");
      const emailChanged = next.email !== saved.email;
      setSaved(next);
      setSavedOnce(true);
      reset(next);
      statusRef.current?.focus();
      toast({ title: "Profile saved", children: emailChanged ? \`Confirm \${next.email} from the link we sent\` : undefined });
    },
  });
  const photo = profile.values.photo;
  const addPhoto = ([file]: File[]) => {
    if (!["image/jpeg", "image/png"].includes(file.type)) return profile.setError("photo", "Choose a JPG or PNG file");
    if (file.size > 2 * 1024 * 1024) return profile.setError("photo", "Choose a photo up to 2 MB");
    profile.setValue("photo", { id: \`\${file.name}-\${file.lastModified}\`, name: file.name, size: fileSize(file.size), state: "uploaded", previewUrl: URL.createObjectURL(file) });
  };
  // The Save bar says what stops the save, what is unsaved, or why Save is off.
  const changed = (Object.keys(fieldNames) as Array<keyof Profile>).filter((key) => profile.values[key] !== saved[key]);
  // A rejected photo keeps the old one, so it never blocks the save.
  const invalid = (["name", "email"] as const).filter((key) => profile.fieldError(key));
  const status = invalid.length ? \`Fix your \${listOf(invalid.map((key) => fieldNames[key]))} to save\`
    : changed.length ? \`Unsaved changes to your \${listOf(changed.map((key) => fieldNames[key]))}\`
      : savedOnce ? "All changes saved" : "No changes to save yet";

  /* ── Notifications: each Toggle saves at once ── */
  const switchEmail = (setting: (typeof emailSettings)[number], on: boolean) => {
    setEmailPrefs((current) => ({ ...current, [setting.id]: on }));
    toast({ id: "email-settings", title: \`\${setting.label} turned \${on ? "on" : "off"}\` });
  };

  /* ── Sign-in and security ── */
  const passwordForm = useFormState({
    initialValues: { current: "", next: "" },
    validate: (values) => ({
      current: values.current ? undefined : "Enter your current password",
      next: !values.next ? "Enter a new password"
        : !passwordRules.every((rule) => rule.test(values.next)) ? "Meet every rule below"
          : values.next === values.current ? "Choose a password you don't use now" : undefined,
    }),
    onSubmit: async (values, { setError }) => {
      if (!(await changePassword(values.current, values.next))) return setError("current", "This doesn't match your current password");
      setPasswordOpen(false);
      setPasswordChanged("just now");
      toast({ title: "Password changed" });
    },
  });
  const openPassword = () => { passwordForm.reset(); setPasswordShown(false); setPasswordOpen(true); };

  const codeForm = useFormState({
    initialValues: { code: "" },
    validate: (values) => ({ code: /^\\d{6}$/.test(values.code.replace(/\\s/g, "")) ? undefined : "Enter the 6-digit code from your app" }),
    onSubmit: async (values) => {
      await turnOnTwoStep(values.code.replace(/\\s/g, ""));
      setTwoStep(true);
      setTwoStepOpen(false);
      toast({ title: "2-step verification turned on" });
    },
  });
  const openTwoStep = () => {
    if (twoStep) return setTurnOffOpen(true);
    codeForm.reset();
    setTwoStepOpen(true);
  };
  const copySetupKey = () => {
    void navigator.clipboard?.writeText(setupKey.replace(/\\s/g, "")).catch(() => undefined);
    toast({ title: "Setup key copied" });
  };

  /* ── Danger zone ── */
  const openDelete = () => { setTypedName(""); setDeleteOpen(true); };
  const confirmDelete = async () => {
    setDeleting(true);
    await deleteWorkspace();
    setDeleting(false);
    setDeleteOpen(false);
    // Your app signs everyone out here and opens the workspace picker.
    toast({ title: "Workspace deleted", children: \`\${workspace.name} is gone for every member\` });
  };

  // Sticky at the bottom of the page while there is more above it (desktop); the phone shell pins it as its actionBar.
  const saveBar = (
    <ActionBar direction="horizontal" aria-label="Profile changes"
      summary={<Text ref={statusRef} tabIndex={-1} as="span" textStyle="Body/Small/Regular" tone="base" role="status">{status}</Text>}
      secondaryAction={{ label: "Discard", disabled: !profile.isDirty || profile.isSubmitting, onClick: () => { profile.reset(); statusRef.current?.focus(); } }}
      primaryAction={{ label: profile.isSubmitting ? "Saving…" : "Save changes", type: "submit", form: formId, disabled: !profile.isDirty || profile.isSubmitting }} />
  );

  return (
    <AppShell
      sidebar={(
        <Sidebar
          // The workspace mark and name head the Sidebar (brand grows with density; the logo slot is for a logo image).
          brand={<Stack direction="row" gap="xs" align="center"><Avatar size="sm" shape="square" theme="violet" alt="">{workspace.initial}</Avatar><Text as="span" textStyle="Body/Base/Bold">{workspace.name}</Text></Stack>}
          sections={nav}
          selectedId="settings"
          // Your router goes here: navigate(\`/\${item.id}\`).
          onItemClick={(item) => { if (item.id !== "settings") notInDemo(item.label); }}
        />
      )}
      header={(
        <AppShellHeader
          // The top row: the collapse toggle, the trail (no Master crumb beside the toggle), then utilities only.
          leading={<Breadcrumbs master={false} items={[{ id: "admin", label: "Admin" }, { id: "settings", label: "Settings" }]} onNavigate={(item, event) => { event.preventDefault(); if (item.id !== "settings") notInDemo(String(item.label)); }} />}
          actions={<>
            <AppShellAction icon="icon-bell-01-line" aria-label="Notifications" count={unread} aria-expanded={inboxOpen} onClick={() => { setUnread(0); setInboxOpen((open) => !open); }} />
            <Menu align="end" trigger={<AppShellAccount name={saved.name} src={saved.photo?.previewUrl} theme="neutral" />} items={[
              { id: "profile", label: "Profile", icon: "icon-user-circle-line", onSelect: () => nameRef.current?.focus() },
              { type: "separator" },
              { id: "sign-out", label: "Sign out", icon: "icon-log-out-01-line", onSelect: () => notInDemo("Signing out") },
            ]} />
          </>}
          main={<PageHeader title="Settings" description={\`Your account and the \${workspace.name} workspace.\`} />}
        />
      )}
      // Under 1024px: a form screen under Admin, so a compact bar with Back to the parent crumb and the Save bar pinned
      // at the bottom (no tab bar).
      topNavigation={<TopNavigation type="compact-alt" title="Settings" leading={{ icon: "icon-chevron-left-line-medium", label: "Back", onClick: () => notInDemo("Admin") }} />}
      actionBar={saveBar}
      sidePanel={inboxOpen ? (
        <SidePanel type="standard" title="Notifications" open onOpenChange={setInboxOpen}>
          <List aria-label="Notifications">
            {notices.map((notice) => (
              <ListItem key={notice.id} title={notice.title} caption={notice.caption} leading={<DockIcon icon={notice.icon} background="subtle" size="md" />} />
            ))}
          </List>
        </SidePanel>
      ) : undefined}
    >
      {/* The Body pads the page margins. */}
      <Stack gap="xl" fillChildren>
        <MobileIntro>Your account and the {workspace.name} workspace.</MobileIntro>

        <SettingsSection title="Profile" description="How you appear to the studio in projects, comments and mentions.">
          <Card>
            <Form form={profile} id={formId}>
              {/* The upload drops under the photo only on a small phone (320): its button needs 119px at Comfortable, and
                  136 keeps the row whole at 390, where 150 is left beside the photo. */}
              <Stack direction="row" wrap gap="lg" align="center">
                <Avatar size="2xl" theme={photo ? "photo" : "neutral"} background="subtle" src={photo?.previewUrl} alt="">{initials(profile.values.name.trim() || saved.name)}</Avatar>
                <Box width="fill" minWidth={136}>
                  <FileUpload label="Profile photo" type="button" buttonLabel="Upload photo" buttonSize={phone ? "md" : "sm"} accept="image/jpeg,image/png" helpText="JPG or PNG, up to 2 MB"
                    thumbnail="none" files={photo ? [photo] : []} onFilesAdd={addPhoto} error={profile.fieldError("photo")}
                    onRemove={() => profile.setValue("photo", null)} />
                </Box>
              </Stack>
              <Stack gap="md">
                <InputField ref={nameRef} label="Full name" autoComplete="name" {...profile.field("name")} />
                <InputField label="Email" type="email" autoComplete="email"
                  helpText={profile.values.email.trim().toLowerCase() !== saved.email ? "We'll email a link to confirm it" : undefined} {...profile.field("email")} />
                <SelectField label="Time zone" options={timeZones} {...profile.selectField("timezone")} />
              </Stack>
            </Form>
          </Card>
        </SettingsSection>

        <SettingsSection title="Notifications" description="What we email you about. Changes save right away.">
          <Card>
            <FormFieldset legend="Email me about" kind="toggle">
              {emailSettings.map((setting) => (
                <Toggle key={setting.id} size={phone ? "lg" : "md"} label={setting.label} caption={setting.caption}
                  checked={emailPrefs[setting.id]} onCheckedChange={(on) => switchEmail(setting, on)} />
              ))}
            </FormFieldset>
          </Card>
        </SettingsSection>

        <SettingsSection title="Sign-in and security" description="Your password and the second step that protects your account.">
          <ListBox theme="shadow">
            <List aria-label="Sign-in methods">
              <ListItem title="Password" caption={\`Last changed \${passwordChanged}\`} onClick={openPassword}
                leading={<DockIcon icon="icon-lock-01-line" background="subtle" size="md" />}
                trailing={<Icon name="icon-chevron-right-line" decorative />} />
              {/* The status Badge sits after the title (Contents slot), so the title keeps its width on phones. */}
              <ListItem title="2-step verification" onClick={openTwoStep}
                leading={<DockIcon icon="icon-passcode-line" background="subtle" size="md" />}
                trailing={<Icon name="icon-chevron-right-line" decorative />}>
                <Stack direction="row" gap="xs" align="center" wrap>
                  <Text as="span" textStyle="Body/Base/Bold">2-step verification</Text>
                  <Badge size="sm" theme={twoStep ? "green" : "neutral"} background="subtle">{twoStep ? "On" : "Off"}</Badge>
                </Stack>
                <Text as="span" textStyle="Body/Small/Regular" tone="light">{twoStep ? "Codes come from your authenticator app" : "Add a code from your phone to each sign-in"}</Text>
              </ListItem>
            </List>
          </ListBox>
        </SettingsSection>

        <SettingsSection title="Danger zone" description="Actions here can't be undone.">
          <Card>
            <Stack gap="md" align="start">
              <Text>Deleting {workspace.name} removes its projects, files and comments for everyone, and every member loses access.</Text>
              <Button level="danger-subtle" startIcon="icon-trash-line" onClick={openDelete}>Delete workspace</Button>
            </Stack>
          </Card>
        </SettingsSection>
      </Stack>
      <DesktopOnly>{saveBar}</DesktopOnly>

      <ModalForm open={passwordOpen} onOpenChange={setPasswordOpen} title="Change password" onSubmit={passwordForm.handleSubmit}
        description="Other devices where you're signed in will sign out."
        primaryAction={{ label: passwordForm.isSubmitting ? "Changing…" : "Change password", disabled: passwordForm.isSubmitting }} secondaryAction={{ label: "Cancel" }}>
        <InputField label="Current password" type="password" autoComplete="current-password" data-autofocus="" {...passwordForm.field("current")} />
        <InputField label="New password" type={passwordShown ? "text" : "password"} autoComplete="new-password" {...passwordForm.field("next")}
          trailing={<InputLeadingTrailing icon={passwordShown ? "icon-eye-off-line" : "icon-eye-line"} aria-label={passwordShown ? "Hide password" : "Show password"} onClick={() => setPasswordShown((shown) => !shown)} />} />
        <InputConditions>
          {passwordRules.map((rule) => (
            <InputConditionItem key={rule.label} label={rule.label} state={!passwordForm.values.next ? "default" : rule.test(passwordForm.values.next) ? "success" : "wrong"} />
          ))}
        </InputConditions>
      </ModalForm>

      <ModalForm open={twoStepOpen} onOpenChange={setTwoStepOpen} title="Turn on 2-step verification" onSubmit={codeForm.handleSubmit}
        description={\`Add \${workspace.name} to your authenticator app with this key, then enter the code the app shows.\`}
        primaryAction={{ label: codeForm.isSubmitting ? "Turning on…" : "Turn on", disabled: codeForm.isSubmitting }} secondaryAction={{ label: "Cancel" }}>
        <DescriptionList layout="stacked" items={[{
          term: "Setup key",
          description: <Text as="span" textStyle="Body/Code/Regular">{setupKey}</Text>,
          action: <IconButton appearance="flat" level="primary" size="sm" aria-label="Copy setup key" icon="icon-copy-line" onClick={copySetupKey} />,
        }]} />
        <InputField label="6-digit code" inputMode="numeric" autoComplete="one-time-code" placeholder="123456" data-autofocus="" {...codeForm.field("code")} />
      </ModalForm>

      <Dialog open={turnOffOpen} onOpenChange={setTurnOffOpen} theme="warning" title="Turn off 2-step verification?"
        description="Signing in will only need your password, so a leaked password is enough to get in."
        primaryAction={{ label: "Turn off", onClick: () => { setTwoStep(false); setTurnOffOpen(false); toast({ title: "2-step verification turned off" }); } }}
        secondaryAction={{ label: "Cancel", autoFocus: true }} />

      <Dialog open={deleteOpen} onOpenChange={(open) => { if (!deleting) setDeleteOpen(open); }} dismissible={!deleting} theme="negative"
        title={\`Delete \${workspace.name}?\`}
        description="Its projects, files and comments are deleted for everyone, and every member loses access. You can't undo this."
        primaryAction={{ label: deleting ? "Deleting…" : "Delete workspace", level: "danger", disabled: deleting || plain(typedName) !== plain(workspace.name), onClick: confirmDelete }}
        secondaryAction={{ label: "Cancel", autoFocus: true, disabled: deleting }}>
        <InputField label={\`Type “\${workspace.name}” to confirm\`} autoComplete="off" value={typedName} onValueChange={setTypedName} readOnly={deleting} />
      </Dialog>
    </AppShell>
  );
}
`,Ys=`/**
 * Template: phone order list with filters (a customer's orders in an art-print shop's app). Copy it into your app and
 * replace the sample data and handlers. Render it inside <ZenProvider typography="mobile" density="comfortable">.
 * Uses only @zen-ds/react components, no custom CSS.
 *
 * - The frame is AppShell's mobile pattern (Top=Bar, Bottom=Tab-Bar): the TopNavigation, the page in the Body at the
 *   phone's margins, and the shop's four roots in a BottomNavigation with Orders selected.
 * - TopNavigation: the large title "Orders" is the screen's h1, with a Search control bar. Both fold into the bar as
 *   the list scrolls, and the folded Search comes back as a Search action at the top right.
 * - Filters: one sideways-scrolling row. Date opens a Bottom Sheet to pick one range (List + ListItem selected), then
 *   single-choice status chips. The result count is announced.
 * - Rows: a Thumbnail of the first print, the order number, prints and total, when it was placed and a status Badge.
 *   Tapping a row opens the order in a Bottom Sheet: Cancel order (with Undo) while it is processing, the tracking
 *   number once shipped, Order again once delivered or cancelled.
 * - Load more adds the next page and moves focus to its first order. An EmptyState offers Clear search or Clear
 *   filters when nothing matches.
 */
import { flushSync } from "react-dom";
import { useLayoutEffect, useRef, useState, type RefObject } from "react";
import {
  AppShell,
  Badge,
  BottomNavigation,
  BottomSheet,
  Button,
  Chip,
  DescriptionList,
  EmptyState,
  Heading,
  Icon,
  IconButton,
  List,
  ListItem,
  Search,
  Stack,
  Text,
  Thumbnail,
  TopNavigation,
  VisuallyHidden,
  plural,
  useToast,
  type BadgeTheme,
  type BottomNavigationItem,
} from "@zen-ds/react";

/* ── Sample data: replace with your own ─────────────────────────────── */
/** "Now" for the sample timestamps: Wednesday, Sep 30, 2026 at 10:45 am. */
const NOW_ISO = "2026-09-30T10:45";
const NOW = new Date(NOW_ISO);
/** Ten orders a page: the list scrolls on any phone (so the large title folds), and Load more adds the rest. */
const PAGE_SIZE = 10;
const TAX_RATE = 0.08;
/** Orders from $100 ship free; smaller ones pay a flat rate. */
const FREE_SHIPPING_FROM = 100;
const SHIPPING_FEE = 6;

/** Sample print artwork drawn inline, so the template runs offline. Use your product image URLs instead. */
const picture = (from: string, to: string) => \`data:image/svg+xml,\${encodeURIComponent(\`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1 1"><linearGradient id="g" x2="1" y2="1"><stop stop-color="\${from}"/><stop offset="1" stop-color="\${to}"/></linearGradient><rect width="1" height="1" fill="url(#g)"/></svg>\`)}\`;
const prints = {
  dusk: { name: "Dusk gradient print", detail: "40 × 50 cm · Matte", price: 64, picture: picture("hsl(18 90% 72%)", "hsl(268 45% 42%)") },
  sea: { name: "Sea glass print", detail: "30 × 40 cm · Matte", price: 42, picture: picture("hsl(172 50% 78%)", "hsl(205 60% 40%)") },
  meadow: { name: "Meadow print", detail: "21 × 30 cm · Gloss", price: 28, picture: picture("hsl(88 45% 75%)", "hsl(140 40% 32%)") },
  saffron: { name: "Saffron print", detail: "30 × 40 cm · Matte", price: 42, picture: picture("hsl(48 95% 72%)", "hsl(22 85% 52%)") },
  lotus: { name: "Lotus pond print", detail: "40 × 50 cm · Gloss", price: 64, picture: picture("hsl(335 70% 82%)", "hsl(165 35% 38%)") },
  monsoon: { name: "Monsoon print", detail: "50 × 70 cm · Matte", price: 86, picture: picture("hsl(205 25% 78%)", "hsl(225 35% 30%)") },
  terracotta: { name: "Terracotta print", detail: "30 × 40 cm · Matte", price: 42, picture: picture("hsl(24 70% 70%)", "hsl(8 55% 38%)") },
  night: { name: "Night market print", detail: "40 × 50 cm · Matte", price: 64, picture: picture("hsl(265 55% 55%)", "hsl(330 65% 32%)") },
  mist: { name: "Ha Long mist print", detail: "50 × 70 cm · Matte", price: 86, picture: picture("hsl(185 30% 88%)", "hsl(200 30% 48%)") },
};
type PrintId = keyof typeof prints;

type Status = "Processing" | "Shipped" | "Delivered" | "Cancelled";
const statuses: Status[] = ["Processing", "Shipped", "Delivered", "Cancelled"];
const statusTheme: Record<Status, BadgeTheme> = { Processing: "yellow", Shipped: "blue", Delivered: "green", Cancelled: "neutral" };

/** Times are local ISO moments ("2026-09-27T09:12"). Each status carries the step it reached; a shipped order its tracking. */
type Order = { id: string; placed: string; items: Array<{ print: PrintId; qty: number }> } & (
  | { status: "Processing" }
  | { status: "Shipped"; shipped: string; arriving: string; tracking: string }
  | { status: "Delivered"; delivered: string }
  | { status: "Cancelled"; cancelled: string }
);

const seed: Order[] = [
  { id: "1058", placed: "2026-09-30T10:32", status: "Processing", items: [{ print: "saffron", qty: 1 }, { print: "meadow", qty: 1 }] },
  { id: "1057", placed: "2026-09-29T16:15", status: "Processing", items: [{ print: "night", qty: 1 }] },
  { id: "1054", placed: "2026-09-27T09:12", status: "Shipped", shipped: "2026-09-28T14:05", arriving: "2026-10-02T18:00", tracking: "GHN 8364 2917 4502", items: [{ print: "dusk", qty: 1 }, { print: "sea", qty: 2 }, { print: "meadow", qty: 1 }] },
  { id: "1051", placed: "2026-09-24T20:48", status: "Shipped", shipped: "2026-09-26T10:20", arriving: "2026-10-01T18:00", tracking: "GHN 8351 0466 2318", items: [{ print: "lotus", qty: 2 }] },
  { id: "1047", placed: "2026-09-14T11:30", status: "Delivered", delivered: "2026-09-18T15:40", items: [{ print: "monsoon", qty: 1 }] },
  { id: "1043", placed: "2026-09-02T08:05", status: "Delivered", delivered: "2026-09-05T11:10", items: [{ print: "terracotta", qty: 1 }, { print: "saffron", qty: 1 }] },
  { id: "1040", placed: "2026-08-21T19:40", status: "Cancelled", cancelled: "2026-08-21T20:02", items: [{ print: "mist", qty: 1 }] },
  { id: "1036", placed: "2026-08-03T13:10", status: "Delivered", delivered: "2026-08-07T16:25", items: [{ print: "sea", qty: 1 }] },
  { id: "1031", placed: "2026-07-12T10:00", status: "Delivered", delivered: "2026-07-16T09:30", items: [{ print: "dusk", qty: 2 }] },
  { id: "1027", placed: "2026-06-18T15:22", status: "Delivered", delivered: "2026-06-22T14:00", items: [{ print: "meadow", qty: 3 }] },
  { id: "1022", placed: "2026-05-02T09:45", status: "Delivered", delivered: "2026-05-06T17:15", items: [{ print: "night", qty: 1 }, { print: "monsoon", qty: 1 }] },
  { id: "1016", placed: "2026-03-08T17:05", status: "Cancelled", cancelled: "2026-03-09T08:40", items: [{ print: "lotus", qty: 1 }] },
  { id: "1011", placed: "2026-01-15T12:00", status: "Delivered", delivered: "2026-01-20T10:05", items: [{ print: "terracotta", qty: 2 }] },
  { id: "1004", placed: "2025-12-20T18:30", status: "Delivered", delivered: "2025-12-24T13:45", items: [{ print: "saffron", qty: 1 }, { print: "sea", qty: 1 }, { print: "dusk", qty: 1 }] },
  { id: "1001", placed: "2025-11-28T10:15", status: "Delivered", delivered: "2025-12-02T15:30", items: [{ print: "mist", qty: 2 }] },
];

/** The app's roots (Figma Bottom-Navigation): line icons, the current one solid. */
const tabs: BottomNavigationItem[] = [
  { id: "shop", label: "Shop", icon: "icon-shopping-bag-02-line", selectedIcon: "icon-shopping-bag-02-solid" },
  { id: "saved", label: "Saved", icon: "icon-heart-line", selectedIcon: "icon-heart-solid" },
  { id: "orders", label: "Orders", icon: "icon-package-line", selectedIcon: "icon-package-solid" },
  { id: "account", label: "Account", icon: "icon-user-circle-line", selectedIcon: "icon-user-circle-solid" },
];

/** The Date filter: one range at a time, measured from NOW. */
const monthsAgo = (months: number) => new Date(NOW.getFullYear(), NOW.getMonth() - months, NOW.getDate());
const ranges: Array<{ id: string; label: string; includes: (date: Date) => boolean }> = [
  { id: "any", label: "Any time", includes: () => true },
  { id: "30-days", label: "Last 30 days", includes: (date) => NOW.getTime() - date.getTime() <= 30 * 86400000 },
  { id: "3-months", label: "Last 3 months", includes: (date) => date >= monthsAgo(3) },
  { id: "2026", label: "2026", includes: (date) => date.getFullYear() === 2026 },
  { id: "2025", label: "2025", includes: (date) => date.getFullYear() === 2025 },
];

/* ── Formatting ─────────────────────────────────────────────────────── */
const money = (value: number) => value.toLocaleString("en-US", { style: "currency", currency: "USD" });
const clock = (date: Date) => date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }).toLowerCase();
const dayStart = (date: Date) => new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
/** "Oct 2, 2026". */
const day = (iso: string) => new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
/** The timestamp ladder: Just now · 13 minutes ago · 10:30 am · Yesterday at 10:30 am · Friday at 10:30 am ·
 * Sep 14 at 10:30 am · Sep 14, 2025. */
function stamp(iso: string) {
  const date = new Date(iso);
  const minutes = Math.floor((NOW.getTime() - date.getTime()) / 60000);
  if (minutes < 1) return "Just now";
  if (minutes < 60) return \`\${plural(minutes, "minute")} ago\`;
  const days = Math.round((dayStart(NOW) - dayStart(date)) / 86400000);
  if (days === 0) return clock(date);
  if (days === 1) return \`Yesterday at \${clock(date)}\`;
  if (days < 7) return \`\${date.toLocaleDateString("en-US", { weekday: "long" })} at \${clock(date)}\`;
  if (date.getFullYear() === NOW.getFullYear()) return \`\${date.toLocaleDateString("en-US", { month: "short", day: "numeric" })} at \${clock(date)}\`;
  return day(iso);
}
/** Prints, subtotal, shipping, tax and total of an order. */
function totals(order: Order) {
  const count = order.items.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = order.items.reduce((sum, item) => sum + item.qty * prints[item.print].price, 0);
  const shipping = subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_FEE;
  const tax = Math.round(subtotal * TAX_RATE * 100) / 100;
  return { count, subtotal, shipping, tax, total: subtotal + shipping + tax };
}
const statusBadge = (status: Status) => <Badge size="sm" theme={statusTheme[status]} background="subtle">{status}</Badge>;

/** The element that scrolls this screen (the nearest scrolling ancestor, else the window), so the large title can fold
 * with it. Unset until the screen has mounted, so the bar never folds to another scroller's position first. */
function useScroller(anchor: RefObject<HTMLElement | null>) {
  const [scroller, setScroller] = useState<RefObject<HTMLElement | null> | "window">();
  useLayoutEffect(() => {
    for (let node = anchor.current?.parentElement; node; node = node.parentElement) {
      if (/(auto|scroll)/.test(getComputedStyle(node).overflowY)) {
        setScroller({ current: node });
        return;
      }
    }
    setScroller("window");
  }, [anchor]);
  return scroller;
}

export function MobileListTemplate() {
  const { toast, dismiss } = useToast();
  const [orders, setOrders] = useState(seed);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<Status | "all">("all");
  const [range, setRange] = useState("any");
  const [shown, setShown] = useState(PAGE_SIZE);
  const [sheet, setSheet] = useState<"date" | "order" | null>(null);
  // The order in the sheet; it stays set while the sheet slides away.
  const [orderId, setOrderId] = useState<string | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const scroller = useScroller(rootRef);

  const term = query.trim().toLowerCase().replace(/^#/, "");
  const rangeOption = ranges.find((option) => option.id === range) ?? ranges[0];
  const matches = orders.filter((order) =>
    (status === "all" || order.status === status)
    && rangeOption.includes(new Date(order.placed))
    && (!term || order.id.includes(term) || order.items.some((item) => prints[item.print].name.toLowerCase().includes(term))));
  const opened = orders.find((order) => order.id === orderId);
  const emptyTitle = term ? \`No results for “\${query.trim()}”\` : "No orders match";

  // A new search or filter starts again from the first page.
  const search = (value: string) => { setQuery(value); setShown(PAGE_SIZE); };
  const filterStatus = (value: Status | "all") => { setStatus(value); setShown(PAGE_SIZE); };
  const pickRange = (id: string) => { setRange(id); setShown(PAGE_SIZE); setSheet(null); };
  const clearFilters = () => { setStatus("all"); setRange("any"); setShown(PAGE_SIZE); };
  // The empty state's Clear buttons bring the rows back and leave; focus moves to the search field, the top of the list.
  const clearSearchAndFocus = () => { search(""); searchRef.current?.focus(); };
  const clearFiltersAndFocus = () => { clearFilters(); searchRef.current?.focus(); };

  // The folded Search action scrolls back to the top; once the bar has unfolded, the field takes focus.
  const openSearch = () => {
    const target = scroller === "window" ? window : scroller?.current;
    if (!target) return;
    let done = false;
    const focus = () => { if (done) return; done = true; requestAnimationFrame(() => searchRef.current?.focus({ preventScroll: true })); };
    target.addEventListener("scrollend", focus, { once: true });
    window.setTimeout(focus, 600); // browsers without scrollend
    target.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Keyboard and screen-reader users carry on at the first new order.
  const loadMore = () => {
    const first = shown;
    flushSync(() => setShown(first + PAGE_SIZE));
    listRef.current?.children[first]?.querySelector("button")?.focus();
  };

  const openOrder = (id: string) => { setOrderId(id); setSheet("order"); };
  /** Focus an order's row when the list shows it: after Undo, or when a sheet opened from a toast closes. */
  const focusOrder = (id: string) => listRef.current?.querySelector<HTMLElement>(\`[data-order="\${id}"] button\`)?.focus();
  const replace = (next: Order) => setOrders((list) => list.map((order) => (order.id === next.id ? next : order)));
  // Cancelling acts at once; Undo in the toast puts the order back as it was, and focus back on its row.
  const cancel = (order: Order) => {
    replace({ id: order.id, placed: order.placed, items: order.items, status: "Cancelled", cancelled: NOW_ISO });
    setSheet(null);
    const toastId = toast({ title: \`Order #\${order.id} cancelled\`, action: { label: "Undo", onClick: () => { flushSync(() => replace(order)); dismiss(toastId); focusOrder(order.id); } } });
  };
  // Order again places the same prints as a new order on top of the list; View opens it.
  const orderAgain = (order: Order) => {
    const id = String(Math.max(...orders.map((entry) => Number(entry.id))) + 1);
    setOrders((list) => [{ id, placed: NOW_ISO, status: "Processing", items: order.items }, ...list]);
    setSheet(null);
    const toastId = toast({ title: \`Order #\${id} placed\`, action: { label: "View", onClick: () => { openOrder(id); dismiss(toastId); } } });
  };
  const copyTracking = async (tracking: string) => {
    try {
      await navigator.clipboard.writeText(tracking);
      toast({ title: "Tracking number copied" });
    } catch {
      toast({ title: "Couldn't copy the tracking number" });
    }
  };

  return (
    <>
      {/* The Bar pattern: the TopNavigation sticks at the top, the Body holds the list at the phone's margins and the
          tab bar stays at the bottom. */}
      <AppShell ref={rootRef}
        // The large title is the screen's h1. Your router also sets document.title to it: "Orders · Your app".
        topNavigation={(
          <TopNavigation scrollRef={scroller} title="Orders" largeTitle="Orders"
            controlBar={<Search ref={searchRef} aria-label="Search orders" placeholder="Search orders" value={query} onValueChange={search} />}
            searchAction={{ label: "Search orders", onClick: openSearch }} />
        )}
        // Your router goes here: navigate(\`/\${id}\`). The root's title is its tab's label.
        bottomNavigation={(
          <BottomNavigation items={tabs} value="orders" showLabels
            onValueChange={(id) => { if (id !== "orders") toast({ title: \`\${tabs.find((tab) => tab.id === id)?.label ?? id} isn't part of this demo\` }); }} />
        )}
      >
        <Stack gap="none">
          {/* One row that scrolls sideways, edge to edge across the Body's margins: Date opens a pick-one sheet, the
              status chips choose one status. */}
          <Stack direction="row" gap="xs" paddingX="margin-comfortable" paddingY="xs" role="group" aria-label="Filter orders"
            style={{ overflowX: "auto", scrollbarWidth: "none", marginInline: "calc(-1 * var(--zen-margin-comfortable, 20px))" }}>
            <Chip variant="advanced" size="medium" dropdown aria-haspopup="dialog" aria-expanded={sheet === "date"} popoverOpen={sheet === "date"}
              selected={range !== "any"} onClick={() => setSheet("date")} onClearSelection={range !== "any" ? () => pickRange("any") : undefined}>
              {range === "any" ? "Date" : rangeOption.label}
            </Chip>
            {(["all", ...statuses] as const).map((option) => (
              <Chip key={option} variant="normal" size="medium" level="primary" selected={status === option} onClick={() => filterStatus(option)}>
                {option === "all" ? "All" : option}
              </Chip>
            ))}
          </Stack>

          {/* The result count is announced as filters and search change. */}
          <Stack role="status">
            {matches.length ? <Text textStyle="Body/Small/Regular" tone="base">{plural(matches.length, "order")}</Text> : <VisuallyHidden>{emptyTitle}</VisuallyHidden>}
          </Stack>

          {matches.length ? (
            // Rows pad 0 at the sides: the Body's margin insets them; xs above and below, like a List-Box on a phone.
            <Stack paddingY="xs" gap="lg" align="stretch">
              <List ref={listRef} aria-label="Orders">
                {matches.slice(0, shown).map((order) => {
                  const { count, total } = totals(order);
                  const cover = prints[order.items[0].print];
                  return (
                    <ListItem key={order.id} data-order={order.id} title={\`Order #\${order.id}\`} caption={<>{\`\${plural(count, "print")} · \${money(total)}\`}<br />{stamp(order.placed)}</>}
                      leading={<Thumbnail src={cover.picture} alt={cover.name} />} trailing={statusBadge(order.status)}
                      selected={sheet === "order" && orderId === order.id} onClick={() => openOrder(order.id)} />
                  );
                })}
              </List>
              {matches.length > shown ? <Button level="tertiary" size="md" onClick={loadMore}>Load more orders</Button> : null}
            </Stack>
          ) : (
            <Stack paddingY="xl">
              {term ? (
                <EmptyState headingLevel={2} icon="icon-search-medium-line" title={emptyTitle} secondaryAction={{ label: "Clear search", onClick: clearSearchAndFocus }}>
                  Try an order number or a print name.
                </EmptyState>
              ) : (
                <EmptyState headingLevel={2} icon="icon-search-medium-line" title={emptyTitle} secondaryAction={{ label: "Clear filters", onClick: clearFiltersAndFocus }}>
                  Try another status or date.
                </EmptyState>
              )}
            </Stack>
          )}
        </Stack>
      </AppShell>

      {/* Pick one range: List + ListItem, the chosen row Selected with a check; picking closes the sheet. */}
      <BottomSheet title="Date placed" open={sheet === "date"} onOpenChange={(open) => { if (!open) setSheet(null); }}>
        <List aria-label="Date placed">
          {ranges.map((option) => (
            <ListItem key={option.id} title={option.label} selected={option.id === range} onClick={() => pickRange(option.id)}
              trailing={option.id === range ? <Icon name="icon-check-line" size="base" decorative /> : undefined} />
          ))}
        </List>
      </BottomSheet>

      {opened ? (
        // The sheet returns focus to the row that opened it; one opened from a toast's View returns it to the order's row.
        <OrderSheet order={opened} open={sheet === "order"} onOpenChange={(open) => { if (!open) { setSheet(null); focusOrder(opened.id); } }}
          onCancel={cancel} onOrderAgain={orderAgain} onCopyTracking={copyTracking} />
      ) : null}
    </>
  );
}

/** One order in a Bottom Sheet: the steps it reached, its prints and payment, and the one action its status allows. */
function OrderSheet({ order, open, onOpenChange, onCancel, onOrderAgain, onCopyTracking }: {
  order: Order;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCancel: (order: Order) => void;
  onOrderAgain: (order: Order) => void;
  onCopyTracking: (tracking: string) => Promise<void>;
}) {
  const { count, subtotal, shipping, tax, total } = totals(order);
  const steps = order.status === "Shipped" ? [
    { id: "shipped", term: "Shipped", description: stamp(order.shipped) },
    { id: "arriving", term: "Arriving", description: day(order.arriving) },
    { id: "tracking", term: "Tracking number", description: order.tracking,
      action: <IconButton appearance="flat" level="primary" size="sm" icon="icon-copy-line" aria-label="Copy tracking number" onClick={() => void onCopyTracking(order.tracking)} /> },
  ] : order.status === "Delivered" ? [{ id: "delivered", term: "Delivered", description: stamp(order.delivered) }]
    : order.status === "Cancelled" ? [{ id: "cancelled", term: "Cancelled", description: stamp(order.cancelled) }] : [];
  return (
    <BottomSheet title={\`Order #\${order.id}\`} open={open} onOpenChange={onOpenChange}
      primaryAction={order.status === "Processing" ? { label: "Cancel order", level: "danger-subtle", onClick: () => onCancel(order) }
        : order.status === "Shipped" ? undefined : { label: "Order again", onClick: () => onOrderAgain(order) }}>
      <DescriptionList items={[
        { id: "status", term: "Status", description: statusBadge(order.status) },
        { id: "placed", term: "Placed", description: stamp(order.placed) },
        ...steps,
      ]} />
      <Stack gap="xs">
        <Heading level={3} textStyle="Body/Small/Bold" tone="light">Prints</Heading>
        <List aria-label={\`Prints in order #\${order.id}\`}>
          {order.items.map((item) => {
            const print = prints[item.print];
            return (
              <ListItem key={item.print} title={print.name} caption={\`\${print.detail} · Qty \${item.qty}\`} leading={<Thumbnail src={print.picture} alt="" />}
                trailing={<Text as="span" textStyle="Body/Base/Regular">{money(print.price * item.qty)}</Text>} />
            );
          })}
        </List>
      </Stack>
      <DescriptionList items={[
        { id: "subtotal", term: \`Subtotal (\${plural(count, "print")})\`, description: money(subtotal) },
        { id: "shipping", term: "Shipping", description: shipping ? money(shipping) : "Free" },
        { id: "tax", term: "Tax (8%)", description: money(tax) },
        { id: "total", term: "Total", description: money(total), emphasis: true },
      ]} />
    </BottomSheet>
  );
}
`,Xs=e=>Math.round(e*100)/100,Zs=e=>e.toLocaleString(`en-US`,{style:`currency`,currency:`USD`}),Qs=e=>e.toLocaleString(`en-US`,{minimumFractionDigits:2,maximumFractionDigits:2}),$s=e=>Number(e.replace(/[$,\s]/g,``)),ec=e=>{let[t,n,r]=e.split(`/`).map(Number);return new Date(r,t-1,n).toLocaleDateString(`en-US`,{month:`short`,day:`numeric`,year:`numeric`})},tc={name:`Đìzai Studio`,initial:`Đ`},nc=`Linh Tran`,rc={number:`INV-0142`,issued:`Aug 31, 2026`,due:`Sep 15, 2026`,terms:`Net 15`,daysOverdue:15,today:`09/30/2026`},ic={name:`Lotus Coffee Co.`,initials:`LC`,since:`Client since Mar 2024`,contact:`Thu Ha Nguyen, Head of marketing`,email:`accounts@lotuscoffee.example`,address:`25 Ly Tu Trong, Ben Nghe Ward, District 1, Ho Chi Minh City, Vietnam`},ac=[{id:`workshop`,item:`Discovery workshop`,detail:`On site, Aug 4 – Aug 5`,qty:2,price:1800},{id:`design`,item:`UX and UI design`,detail:`Rewards and checkout flows`,qty:64,price:95},{id:`system`,item:`Design system`,detail:`Tokens and 24 components`,qty:1,price:4200},{id:`testing`,item:`Usability testing`,detail:`Moderated sessions`,qty:5,price:320}],oc=.05,sc=.1,cc=ac.reduce((e,t)=>e+t.qty*t.price,0),lc=Xs(cc*oc),uc=Xs((cc-lc)*sc),dc=Xs(cc-lc+uc),fc=[{id:`viewed-2`,title:`Viewed by Thu Ha Nguyen`,caption:`Monday at 9:12 am`,icon:`icon-eye-line`},{id:`reminder`,title:`Automatic reminder sent`,caption:`To ${ic.email} · Sep 22 at 9:00 am`,icon:`icon-mail-01-line`},{id:`viewed`,title:`Viewed by Thu Ha Nguyen`,caption:`Sep 1 at 10:24 am`,icon:`icon-eye-line`},{id:`sent`,title:`Invoice sent`,caption:`To ${ic.email} · Aug 31 at 4:05 pm`,icon:`icon-send-01-line`},{id:`created`,title:`Invoice created`,caption:`By ${nc} · Aug 31 at 3:52 pm`,icon:`icon-receipt-line`}],pc=[{id:`due-0145`,title:`Invoice due tomorrow`,caption:`INV-0145 · Hanoi Rail Studio · 8:00 am`,icon:`icon-clock-line`},{id:`paid-0139`,title:`Payment received`,caption:`INV-0139 · Mekong Travel · Yesterday at 4:12 pm`,icon:`icon-bank-note-01-line`},{id:`quote-0031`,title:`Quote accepted`,caption:`Q-0031 · Saigon Bloom · Monday at 11:20 am`,icon:`icon-file-check-line`}],mc=[{label:`Bank transfer`,value:`bank`},{label:`Card`,value:`card`},{label:`Cash`,value:`cash`}],hc=[{items:[{id:`home`,label:`Home`,icon:`icon-home-03-line`},{id:`invoices`,label:`Invoices`,icon:`icon-receipt-line`},{id:`quotes`,label:`Quotes`,icon:`icon-file-doc-line`},{id:`clients`,label:`Clients`,icon:`icon-users-line`},{id:`payments`,label:`Payments`,icon:`icon-bank-note-01-line`},{id:`reports`,label:`Reports`,icon:`icon-bar-chart-01-line`},{id:`settings`,label:`Settings`,icon:`icon-settings-01-line`}]}];function gc({children:e}){return Ne()?.layout===`mobile`?(0,Y.jsx)(Y.Fragment,{children:e}):null}function _c({title:e,entries:t,open:n,onOpenChange:r}){let i=t.filter(e=>e.type!==`separator`&&e.type!==`group`&&!e.disabled);return(0,Y.jsx)(ie,{type:`action`,open:n,onOpenChange:r,title:e,items:i.map(({id:e,label:t,icon:n,danger:r})=>({id:e,label:t,icon:n,destructive:r})),onSelect:e=>{r(!1),i.find(t=>t.id===e.id)?.onSelect?.()}})}function vc(){let{toast:e,dismiss:t}=re(),r=we()?.breakpoint===`mobile`,[i,c]=(0,J.useState)(`overview`),[u,d]=(0,J.useState)([]),[m,_]=(0,J.useState)(!1),[v,te]=(0,J.useState)(fc),[y,ne]=(0,J.useState)(`Sep 22`),[b,x]=(0,J.useState)(!1),[w,T]=(0,J.useState)(dc),[E,D]=(0,J.useState)(!1),[ie,O]=(0,J.useState)(!1),[ae,oe]=(0,J.useState)(!1),[A,se]=(0,J.useState)(pc.length),ce=Xs(u.reduce((e,t)=>e+t.amount,0)),P=m?0:Xs(dc-ce),F=Zs(P),fe=m?{label:`Void`,theme:`neutral`}:P===0?{label:`Paid`,theme:`green`}:ce>0?{label:`Partially paid`,theme:`yellow`}:{label:`Overdue`,theme:`red`},pe=m?`Voided Sep 30, 2026`:P===0?`Paid in full`:`Due ${rc.due}`,me=t=>e({title:`${t} isn't part of this demo`}),R=e=>te(t=>[e,...t]),z=()=>{ne(`today`),R({id:`reminder-${Date.now()}`,title:`Reminder sent`,caption:`To ${ic.email} · Just now`,icon:`icon-mail-01-line`}),e({title:`Reminder sent`,children:`To ${ic.email}`})},he=()=>e({title:`Invoice duplicated`,children:`INV-0143 is saved as a draft`}),B=de({initialValues:{amount:``,date:rc.today,method:`bank`,reference:``},validate:e=>{let t=$s(e.amount);return{amount:!e.amount.trim()||!(t>0)?`Enter the amount you received, like 5,000.00`:t>P?`Enter at most ${Zs(P)}, the amount due`:void 0,date:/^\d{2}\/\d{2}\/\d{4}$/.test(e.date)?void 0:`Enter the date the payment arrived`}},onSubmit:(n,{reset:r})=>{let i=$s(n.amount),a=`payment-${Date.now()}`,o=(mc.find(e=>e.value===n.method)?.label??`Bank transfer`).toLowerCase(),s=n.reference.trim()?` · Ref. ${n.reference.trim()}`:``;d(e=>[...e,{id:a,amount:i,date:ec(n.date)}]),R({id:a,title:`Payment recorded`,caption:`${Zs(i)} by ${o}${s} · Just now`,icon:`icon-bank-note-01-line`,theme:`green`}),x(!1),r();let c=e({type:`positive`,title:`Payment recorded`,children:`${Zs(i)} by ${o}`,action:{label:`Undo`,onClick:()=>{d(e=>e.filter(e=>e.id!==a)),te(e=>e.filter(e=>e.id!==a)),t(c)}}})}}),ve=()=>{B.reset({amount:Qs(P),date:rc.today,method:`bank`,reference:``}),T(P),x(!0)},ye=[{id:`download`,label:`Download PDF`,icon:`icon-download-01-line`,onSelect:()=>e({title:`PDF downloaded`,children:`${rc.number}.pdf`})},{id:`duplicate`,label:`Duplicate`,icon:`icon-copy-line`,onSelect:he},{type:`separator`},{id:`void`,label:`Void invoice`,icon:`icon-slash-circle-01-line`,danger:!0,disabled:m||ce>0,caption:m?`This invoice is void`:ce>0?`Invoices with payments can't be voided`:void 0,onSelect:()=>D(!0)}],be=`Invoice ${rc.number}`,xe=`${ic.name} · ${pe}`,Se=(0,Y.jsx)(Ve,{theme:fe.theme,background:`subtle`,children:fe.label}),U=e=>(0,Y.jsx)(ue,{"aria-label":`Invoice sections`,idPrefix:`invoice`,value:i,onValueChange:c,fullWidth:e,items:[{id:`overview`,label:`Overview`},{id:`activity`,label:`Activity`,badge:v.length}]}),W=r?[{id:`item`,header:`Item`,cell:e=>(0,Y.jsx)(g,{bold:!0,caption:`${e.qty} × ${Zs(e.price)}`,children:e.item})},{id:`amount`,header:`Amount`,align:`right`,cell:e=>(0,Y.jsx)(g,{children:Zs(e.qty*e.price)})}]:[{id:`item`,header:`Item`,cell:e=>(0,Y.jsx)(g,{bold:!0,caption:e.detail,children:e.item})},{id:`qty`,header:`Qty`,align:`right`,cell:e=>(0,Y.jsx)(g,{children:e.qty})},{id:`price`,header:`Unit price`,align:`right`,cell:e=>(0,Y.jsx)(g,{children:Zs(e.price)})},{id:`amount`,header:`Amount`,align:`right`,cell:e=>(0,Y.jsx)(g,{children:Zs(e.qty*e.price)})}];return(0,Y.jsxs)(C,{sidebar:(0,Y.jsx)(Le,{brand:(0,Y.jsxs)(M,{direction:`row`,gap:`xs`,align:`center`,children:[(0,Y.jsx)(L,{size:`sm`,shape:`square`,theme:`violet`,alt:``,children:tc.initial}),(0,Y.jsx)(j,{as:`span`,textStyle:`Body/Base/Bold`,children:tc.name})]}),sections:hc,selectedId:`invoices`,onItemClick:e=>me(e.label)}),header:(0,Y.jsx)(a,{leading:(0,Y.jsx)(h,{master:!1,items:[{id:`invoices`,label:`Invoices`},{id:rc.number,label:rc.number}],onNavigate:(e,t)=>{t.preventDefault(),me(String(e.label))}}),actions:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(Ze,{icon:`icon-bell-01-line`,"aria-label":`Notifications`,count:A,"aria-expanded":ae,onClick:()=>{se(0),oe(e=>!e)}}),(0,Y.jsx)(S,{align:`end`,trigger:(0,Y.jsx)(le,{name:nc,theme:`teal`}),items:[{id:`profile`,label:`Profile`,icon:`icon-user-circle-line`,onSelect:()=>me(`Profile`)},{type:`separator`},{id:`sign-out`,label:`Sign out`,icon:`icon-log-out-01-line`,onSelect:()=>me(`Signing out`)}]})]}),main:(0,Y.jsx)(I,{title:be,meta:Se,description:xe,actions:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(S,{align:`end`,trigger:(0,Y.jsx)(l,{"aria-label":`Actions for ${rc.number}`,icon:`icon-dots-horizontal-line`}),items:ye}),P>0?(0,Y.jsx)(f,{level:`primary`,startIcon:`icon-bank-note-01-line`,onClick:ve,children:`Record payment`}):null]})}),sections:U(!1)}),topNavigation:(0,Y.jsx)(k,{type:`compact-alt`,title:be,controlBar:U(!0),leading:{icon:`icon-chevron-left-line-medium`,label:`Back`,onClick:()=>me(`Invoices`)},trailing:[{icon:`icon-dots-horizontal-line`,label:`Actions for ${rc.number}`,onClick:()=>O(!0)}]}),actionBar:P>0?(0,Y.jsx)(Ge,{primaryAction:{label:`Record payment`,onClick:ve}}):void 0,sidePanel:ae?(0,Y.jsx)(Ce,{type:`standard`,title:`Notifications`,open:!0,onOpenChange:oe,children:(0,Y.jsx)(q,{"aria-label":`Notifications`,children:pc.map(e=>(0,Y.jsx)(s,{title:e.title,caption:e.caption,leading:(0,Y.jsx)(_e,{icon:e.icon,background:`subtle`,size:`md`})},e.id))})}):void 0,children:[(0,Y.jsx)(gc,{children:(0,Y.jsxs)(M,{gap:`xs`,align:`start`,children:[Se,(0,Y.jsx)(j,{tone:`base`,children:xe})]})}),(0,Y.jsxs)(H,{columns:{mobile:1,tablet:1,desktop:`minmax(0, 2fr) minmax(300px, 1fr)`},gap:`lg`,align:`start`,children:[(0,Y.jsxs)(M,{gap:`lg`,children:[(0,Y.jsx)(qe,{idPrefix:`invoice`,id:`overview`,hidden:i!==`overview`,children:(0,Y.jsxs)(M,{gap:`lg`,children:[(0,Y.jsx)(Ue,{as:`section`,"aria-labelledby":`invoice-lines-title`,children:(0,Y.jsxs)(M,{gap:`md`,children:[(0,Y.jsx)(V,{level:2,textStyle:`Heading/Subheading`,id:`invoice-lines-title`,children:`Line items`}),(0,Y.jsx)(o,{"aria-labelledby":`invoice-lines-title`,rows:ac,getRowId:e=>e.id,columns:W}),(0,Y.jsx)(ge,{paddingX:`md`,children:(0,Y.jsx)(Je,{stackBelow:0,items:[{term:`Subtotal`,description:Zs(cc)},{term:`Discount (${oc*100}%)`,description:`−${Zs(lc)}`},{term:`Tax (${sc*100}%)`,description:Zs(uc)},{term:`Total`,description:Zs(dc),emphasis:!0}]})})]})}),(0,Y.jsx)(Ue,{as:`section`,"aria-labelledby":`invoice-notes-title`,children:(0,Y.jsxs)(M,{gap:`md`,children:[(0,Y.jsx)(V,{level:2,textStyle:`Heading/Subheading`,id:`invoice-notes-title`,children:`Notes`}),(0,Y.jsx)(Je,{layout:`stacked`,items:[{term:`Message to client`,description:`Thanks for trusting us with phase 2 of the Lotus Rewards app. This invoice covers the work we delivered in August.`},{term:`Payment instructions`,description:`Bank transfer to ${tc.name} JSC, Vietcombank account ending 3456. Use ${rc.number} as the reference.`}]})]})})]})}),(0,Y.jsx)(qe,{idPrefix:`invoice`,id:`activity`,hidden:i!==`activity`,children:(0,Y.jsx)(N,{theme:`shadow`,children:(0,Y.jsx)(q,{"aria-label":`Invoice activity`,children:v.map(e=>(0,Y.jsx)(s,{title:e.title,caption:e.caption,leading:(0,Y.jsx)(_e,{icon:e.icon,theme:e.theme??`neutral`,background:`subtle`,size:`md`})},e.id))})})})]}),(0,Y.jsxs)(H,{as:`aside`,"aria-label":`Payment and client`,columns:{mobile:1,tablet:2,desktop:1},gap:`lg`,align:`start`,children:[(0,Y.jsxs)(M,{gap:`lg`,children:[(0,Y.jsx)(Ue,{theme:`solid`,color:`neutral`,as:`section`,"aria-labelledby":`invoice-payment-title`,children:(0,Y.jsxs)(M,{gap:`xl`,children:[(0,Y.jsxs)(M,{direction:`row`,gap:`sm`,justify:`between`,align:`center`,children:[(0,Y.jsx)(V,{level:2,textStyle:`Heading/Subheading`,id:`invoice-payment-title`,children:`Amount due`}),P>0?(0,Y.jsx)(Ve,{theme:`inverse`,leadingIcon:!1,children:`${rc.daysOverdue} days overdue`}):null]}),(0,Y.jsxs)(M,{gap:`2xs`,children:[(0,Y.jsx)(j,{as:`span`,textStyle:`Heading/1`,tabularNumbers:!0,children:F}),(0,Y.jsx)(j,{textStyle:`Body/Small/Regular`,tone:`light`,children:m?`This invoice is void and stays in your records. Duplicate it to bill the work again.`:P===0?`Paid in full. The last payment arrived ${u.at(-1)?.date}.`:`${ce>0?`${ic.name} has paid ${Zs(ce)} so far.`:`${ic.name} hasn't paid yet.`} The last reminder went out ${y}.`})]}),m?(0,Y.jsx)(f,{level:`tertiary`,onClick:he,children:`Duplicate`}):P>0?(0,Y.jsx)(f,{level:`tertiary`,onClick:z,children:`Send reminder`}):null]})}),(0,Y.jsx)(Ue,{as:`section`,"aria-label":`Payment details`,children:(0,Y.jsx)(Je,{stackBelow:0,items:[{term:`Issued`,description:rc.issued},{term:`Due`,description:rc.due},{term:`Terms`,description:rc.terms},{term:`Invoice total`,description:Zs(dc)},{term:`Paid`,description:Zs(ce)}]})})]}),(0,Y.jsx)(Ue,{as:`section`,"aria-labelledby":`invoice-client-title`,children:(0,Y.jsxs)(M,{gap:`md`,children:[(0,Y.jsx)(V,{level:2,textStyle:`Heading/Subheading`,id:`invoice-client-title`,children:`Client`}),(0,Y.jsx)(q,{"aria-labelledby":`invoice-client-title`,children:(0,Y.jsx)(s,{title:ic.name,caption:ic.since,onClick:()=>me(ic.name),leading:(0,Y.jsx)(L,{size:`md`,shape:`square`,theme:`orange`,background:`subtle`,alt:``,children:ic.initials}),trailing:(0,Y.jsx)(Re,{name:`icon-chevron-right-line`,decorative:!0})})}),(0,Y.jsx)(Je,{layout:`stacked`,items:[{term:`Contact`,description:ic.contact},{term:`Email`,description:ic.email,action:(0,Y.jsx)(l,{appearance:`flat`,level:`primary`,size:`sm`,"aria-label":`Copy email`,icon:`icon-copy-line`,onClick:()=>{navigator.clipboard?.writeText(ic.email).catch(()=>void 0),e({title:`Email copied`})}})},{term:`Billing address`,description:ic.address}]})]})})]})]}),(0,Y.jsxs)(Me,{open:b,onOpenChange:x,title:`Record payment`,description:`${ic.name} · ${Zs(w)} due`,onSubmit:B.handleSubmit,primaryAction:{label:`Record payment`},secondaryAction:{label:`Cancel`},children:[(0,Y.jsx)(p,{label:`Amount (USD)`,inputMode:`decimal`,autoComplete:`off`,placeholder:`5,000.00`,...B.field(`amount`)}),(0,Y.jsx)(n,{label:`Payment date`,...B.dateField(`date`)}),(0,Y.jsx)(ee,{label:`Method`,options:mc,...B.selectField(`method`)}),(0,Y.jsx)(p,{label:`Reference`,labelOptional:!0,autoComplete:`off`,placeholder:`FT26273018`,...B.field(`reference`)})]}),(0,Y.jsx)(_c,{title:be,entries:ye,open:ie,onOpenChange:O}),(0,Y.jsx)(Te,{open:E,onOpenChange:D,theme:`negative`,title:`Void invoice ${rc.number}?`,description:`${ic.name} can no longer pay it, and it stays in your records as void. You can't undo this.`,primaryAction:{label:`Void invoice`,level:`danger`,onClick:()=>{_(!0),D(!1),R({id:`void`,title:`Invoice voided`,caption:`By ${nc} · Just now`,icon:`icon-slash-circle-01-line`,theme:`red`}),e({title:`Invoice voided`})}},secondaryAction:{label:`Cancel`,autoFocus:!0,onClick:()=>D(!1)}})]})}var yc=`/**
 * Template: detail page (an invoice in a billing app). Copy it into your app, then replace the sample data and handlers.
 * Render it inside your app's <ZenProvider>. Uses only @zen-ds/react components, no custom CSS.
 *
 * - AppShell, Sidebar pattern. The header's top row: Breadcrumbs back to Invoices, Notifications (a docked Side Panel)
 *   and the account menu. Its Main row: the PageHeader with the invoice number, its status Badge and due date, a More
 *   Menu (Download PDF, Duplicate, Void → negative Dialog) and one Primary, Record payment → ModalForm. Its Sections
 *   row: Tabs Overview / Activity.
 * - Main column + aside: Overview shows the line items Table with DescriptionList totals and the notes, Activity the
 *   invoice's timeline. The aside stays beside both tabs: the amount due with its
 *   reminder on the page's one Solid card, the payment facts and the client.
 * - Recording a payment updates the status, the amounts and the timeline, and its Toast offers Undo.
 * - Phone and upright tablet (the shell's mobile layout, below 1024px): a child screen. A compact TopNavigation with Back
 *   to Invoices, the invoice number and More (a Bottom Sheet), the Tabs under it; the status and due date open the
 *   page; Record payment is the Action Bar at the bottom. Phones also drop the Qty and Unit price columns.
 */
import { useState, type ReactNode } from "react";
import {
  ActionBar,
  AppShell,
  AppShellAccount,
  AppShellAction,
  AppShellHeader,
  Avatar,
  Badge,
  BottomSheet,
  Box,
  Breadcrumbs,
  Button,
  Card,
  DateField,
  DescriptionList,
  Dialog,
  DockIcon,
  Grid,
  Heading,
  Icon,
  IconButton,
  InputField,
  List, ListBox,
  ListItem,
  Menu,
  ModalForm,
  PageHeader,
  SelectField,
  SidePanel,
  Sidebar,
  Stack,
  Table,
  TabPanel,
  TableText,
  Tabs,
  Text,
  TopNavigation,
  useAppShell,
  useFormState,
  useToast,
  useZen,
  type BadgeTheme,
  type DockIconTheme,
  type IconName,
  type MenuEntry,
  type MenuItemData,
  type SidebarSection,
  type TableColumn,
} from "@zen-ds/react";

/* ── Sample data: replace with your own ─────────────────────────────── */
const round = (value: number) => Math.round(value * 100) / 100;
const money = (value: number) => value.toLocaleString("en-US", { style: "currency", currency: "USD" });
const amountText = (value: number) => value.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const parseAmount = (text: string) => Number(text.replace(/[$,\\s]/g, ""));
/** DateField values are MM/DD/YYYY; people read "Sep 30, 2026". */
const readDate = (value: string) => {
  const [month, day, year] = value.split("/").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
};

const workspace = { name: "Đìzai Studio", initial: "Đ" };
const signedIn = "Linh Tran";
const invoice = { number: "INV-0142", issued: "Aug 31, 2026", due: "Sep 15, 2026", terms: "Net 15", daysOverdue: 15, today: "09/30/2026" };
const client = {
  name: "Lotus Coffee Co.",
  initials: "LC",
  since: "Client since Mar 2024",
  contact: "Thu Ha Nguyen, Head of marketing",
  email: "accounts@lotuscoffee.example",
  address: "25 Ly Tu Trong, Ben Nghe Ward, District 1, Ho Chi Minh City, Vietnam",
};

type Line = { id: string; item: string; detail: string; qty: number; price: number };
const lines: Line[] = [
  { id: "workshop", item: "Discovery workshop", detail: "On site, Aug 4 – Aug 5", qty: 2, price: 1800 },
  { id: "design", item: "UX and UI design", detail: "Rewards and checkout flows", qty: 64, price: 95 },
  { id: "system", item: "Design system", detail: "Tokens and 24 components", qty: 1, price: 4200 },
  { id: "testing", item: "Usability testing", detail: "Moderated sessions", qty: 5, price: 320 },
];
const DISCOUNT_RATE = 0.05;
const TAX_RATE = 0.1;
const subtotal = lines.reduce((sum, line) => sum + line.qty * line.price, 0);
const discount = round(subtotal * DISCOUNT_RATE);
const tax = round((subtotal - discount) * TAX_RATE);
const total = round(subtotal - discount + tax);

/** Timeline events, newest first; timestamps follow the ladder (today is Wednesday, Sep 30, 2026). */
type Activity = { id: string; title: string; caption: string; icon: IconName; theme?: DockIconTheme };
const history: Activity[] = [
  { id: "viewed-2", title: "Viewed by Thu Ha Nguyen", caption: "Monday at 9:12 am", icon: "icon-eye-line" },
  { id: "reminder", title: "Automatic reminder sent", caption: \`To \${client.email} · Sep 22 at 9:00 am\`, icon: "icon-mail-01-line" },
  { id: "viewed", title: "Viewed by Thu Ha Nguyen", caption: "Sep 1 at 10:24 am", icon: "icon-eye-line" },
  { id: "sent", title: "Invoice sent", caption: \`To \${client.email} · Aug 31 at 4:05 pm\`, icon: "icon-send-01-line" },
  { id: "created", title: "Invoice created", caption: \`By \${signedIn} · Aug 31 at 3:52 pm\`, icon: "icon-receipt-line" },
];
const notifications: Activity[] = [
  { id: "due-0145", title: "Invoice due tomorrow", caption: "INV-0145 · Hanoi Rail Studio · 8:00 am", icon: "icon-clock-line" },
  { id: "paid-0139", title: "Payment received", caption: "INV-0139 · Mekong Travel · Yesterday at 4:12 pm", icon: "icon-bank-note-01-line" },
  { id: "quote-0031", title: "Quote accepted", caption: "Q-0031 · Saigon Bloom · Monday at 11:20 am", icon: "icon-file-check-line" },
];
const methods = [{ label: "Bank transfer", value: "bank" }, { label: "Card", value: "card" }, { label: "Cash", value: "cash" }];
type Payment = { id: string; amount: number; date: string };

const nav: SidebarSection[] = [
  { items: [
    { id: "home", label: "Home", icon: "icon-home-03-line" },
    { id: "invoices", label: "Invoices", icon: "icon-receipt-line" },
    { id: "quotes", label: "Quotes", icon: "icon-file-doc-line" },
    { id: "clients", label: "Clients", icon: "icon-users-line" },
    { id: "payments", label: "Payments", icon: "icon-bank-note-01-line" },
    { id: "reports", label: "Reports", icon: "icon-bar-chart-01-line" },
    { id: "settings", label: "Settings", icon: "icon-settings-01-line" },
  ] },
];

/* ── Layout parts ────────────────────────────────────────────────────── */
/** Only in the shell's mobile layout (below 1024px), where the TopNavigation shows the title alone: the rest of the
 *  PageHeader (the status and what is due) opens the page instead. */
function MobileOnly({ children }: { children: ReactNode }) {
  return useAppShell()?.layout === "mobile" ? <>{children}</> : null;
}
/** A Menu's commands in an action Bottom Sheet (popovers are for pointers): no separators and nothing that's off;
 *  choosing one closes the sheet and runs it. */
function ActionSheet({ title, entries, open, onOpenChange }: { title: string; entries: MenuEntry[]; open: boolean; onOpenChange: (open: boolean) => void }) {
  const items = entries.filter((entry): entry is MenuItemData => entry.type !== "separator" && entry.type !== "group" && !entry.disabled);
  return (
    <BottomSheet type="action" open={open} onOpenChange={onOpenChange} title={title}
      items={items.map(({ id, label, icon, danger }) => ({ id, label, icon, destructive: danger }))}
      onSelect={(item) => { onOpenChange(false); items.find((entry) => entry.id === item.id)?.onSelect?.(); }} />
  );
}

export function DetailTemplate() {
  const { toast, dismiss } = useToast();
  // Phones drop the Qty and Unit price columns (the item's caption carries "2 × $1,800.00" instead).
  const compact = useZen()?.breakpoint === "mobile";
  const [tab, setTab] = useState("overview");
  const [payments, setPayments] = useState<Payment[]>([]);
  const [voided, setVoided] = useState(false);
  const [activity, setActivity] = useState(history);
  const [lastReminder, setLastReminder] = useState("Sep 22");
  const [recording, setRecording] = useState(false);
  // The amount due when the form opened: its description keeps it while the form closes after a payment.
  const [dueAtOpen, setDueAtOpen] = useState(total);
  const [confirmVoid, setConfirmVoid] = useState(false);
  const [moreSheet, setMoreSheet] = useState(false);
  const [inboxOpen, setInboxOpen] = useState(false);
  const [unread, setUnread] = useState(notifications.length);

  const paid = round(payments.reduce((sum, item) => sum + item.amount, 0));
  const balance = voided ? 0 : round(total - paid);
  const amountDue = money(balance);
  const status: { label: string; theme: BadgeTheme } = voided ? { label: "Void", theme: "neutral" }
    : balance === 0 ? { label: "Paid", theme: "green" }
    : paid > 0 ? { label: "Partially paid", theme: "yellow" }
    : { label: "Overdue", theme: "red" };
  const summary = voided ? "Voided Sep 30, 2026" : balance === 0 ? "Paid in full" : \`Due \${invoice.due}\`;

  // Your router goes here: navigate to the list, the client or another section.
  const notInDemo = (label: string) => toast({ title: \`\${label} isn't part of this demo\` });
  const log = (event: Activity) => setActivity((list) => [event, ...list]);
  const remind = () => {
    setLastReminder("today");
    log({ id: \`reminder-\${Date.now()}\`, title: "Reminder sent", caption: \`To \${client.email} · Just now\`, icon: "icon-mail-01-line" });
    toast({ title: "Reminder sent", children: \`To \${client.email}\` });
  };
  const duplicate = () => toast({ title: "Invoice duplicated", children: "INV-0143 is saved as a draft" });

  const payment = useFormState({
    initialValues: { amount: "", date: invoice.today, method: "bank", reference: "" },
    validate: (values) => {
      const amount = parseAmount(values.amount);
      return {
        amount: !values.amount.trim() || !(amount > 0) ? "Enter the amount you received, like 5,000.00"
          : amount > balance ? \`Enter at most \${money(balance)}, the amount due\` : undefined,
        date: /^\\d{2}\\/\\d{2}\\/\\d{4}$/.test(values.date) ? undefined : "Enter the date the payment arrived",
      };
    },
    onSubmit: (values, { reset }) => {
      const amount = parseAmount(values.amount);
      const id = \`payment-\${Date.now()}\`;
      const method = (methods.find((item) => item.value === values.method)?.label ?? "Bank transfer").toLowerCase();
      const reference = values.reference.trim() ? \` · Ref. \${values.reference.trim()}\` : "";
      setPayments((list) => [...list, { id, amount, date: readDate(values.date) }]);
      log({ id, title: "Payment recorded", caption: \`\${money(amount)} by \${method}\${reference} · Just now\`, icon: "icon-bank-note-01-line", theme: "green" });
      setRecording(false);
      reset();
      // Recording is undoable, so it acts first and offers Undo instead of asking to confirm.
      const toastId = toast({ type: "positive", title: "Payment recorded", children: \`\${money(amount)} by \${method}\`, action: { label: "Undo", onClick: () => {
        setPayments((list) => list.filter((item) => item.id !== id));
        setActivity((list) => list.filter((event) => event.id !== id));
        dismiss(toastId);
      } } });
    },
  });
  // Prefill the amount due each time the form opens.
  const recordPayment = () => {
    payment.reset({ amount: amountText(balance), date: invoice.today, method: "bank", reference: "" });
    setDueAtOpen(balance);
    setRecording(true);
  };

  const moreItems: MenuEntry[] = [
    { id: "download", label: "Download PDF", icon: "icon-download-01-line", onSelect: () => toast({ title: "PDF downloaded", children: \`\${invoice.number}.pdf\` }) },
    { id: "duplicate", label: "Duplicate", icon: "icon-copy-line", onSelect: duplicate },
    { type: "separator" },
    { id: "void", label: "Void invoice", icon: "icon-slash-circle-01-line", danger: true, disabled: voided || paid > 0,
      caption: voided ? "This invoice is void" : paid > 0 ? "Invoices with payments can't be voided" : undefined, onSelect: () => setConfirmVoid(true) },
  ];
  const title = \`Invoice \${invoice.number}\`;
  const description = \`\${client.name} · \${summary}\`;
  const statusBadge = <Badge theme={status.theme} background="subtle">{status.label}</Badge>;
  /** The invoice's views: the header's Sections row on a desktop, the TopNavigation's control bar (full width) on a phone. */
  const sectionTabs = (fullWidth: boolean) => (
    <Tabs aria-label="Invoice sections" idPrefix="invoice" value={tab} onValueChange={setTab} fullWidth={fullWidth}
      items={[{ id: "overview", label: "Overview" }, { id: "activity", label: "Activity", badge: activity.length }]} />
  );

  const columns: TableColumn<Line>[] = compact ? [
    { id: "item", header: "Item", cell: (row) => <TableText bold caption={\`\${row.qty} × \${money(row.price)}\`}>{row.item}</TableText> },
    { id: "amount", header: "Amount", align: "right", cell: (row) => <TableText>{money(row.qty * row.price)}</TableText> },
  ] : [
    { id: "item", header: "Item", cell: (row) => <TableText bold caption={row.detail}>{row.item}</TableText> },
    { id: "qty", header: "Qty", align: "right", cell: (row) => <TableText>{row.qty}</TableText> },
    { id: "price", header: "Unit price", align: "right", cell: (row) => <TableText>{money(row.price)}</TableText> },
    { id: "amount", header: "Amount", align: "right", cell: (row) => <TableText>{money(row.qty * row.price)}</TableText> },
  ];

  return (
    <AppShell
      sidebar={(
        <Sidebar
          // The workspace mark and name head the Sidebar (brand grows with density; the logo slot is for a logo image).
          brand={<Stack direction="row" gap="xs" align="center"><Avatar size="sm" shape="square" theme="violet" alt="">{workspace.initial}</Avatar><Text as="span" textStyle="Body/Base/Bold">{workspace.name}</Text></Stack>}
          sections={nav}
          selectedId="invoices"
          onItemClick={(item) => notInDemo(item.label)}
        />
      )}
      header={(
        <AppShellHeader
          // The top row: the trail back to Invoices (no Master crumb beside the collapse toggle), then utilities only.
          leading={<Breadcrumbs master={false} items={[{ id: "invoices", label: "Invoices" }, { id: invoice.number, label: invoice.number }]} onNavigate={(item, event) => { event.preventDefault(); notInDemo(String(item.label)); }} />}
          actions={<>
            <AppShellAction icon="icon-bell-01-line" aria-label="Notifications" count={unread} aria-expanded={inboxOpen} onClick={() => { setUnread(0); setInboxOpen((open) => !open); }} />
            <Menu align="end" trigger={<AppShellAccount name={signedIn} theme="teal" />} items={[
              { id: "profile", label: "Profile", icon: "icon-user-circle-line", onSelect: () => notInDemo("Profile") },
              { type: "separator" },
              { id: "sign-out", label: "Sign out", icon: "icon-log-out-01-line", onSelect: () => notInDemo("Signing out") },
            ]} />
          </>}
          // The Main row: the page's own header, its More menu and one Primary; the invoice's views under it.
          main={(
            <PageHeader title={title} meta={statusBadge} description={description}
              actions={<>
                <Menu align="end" trigger={<IconButton aria-label={\`Actions for \${invoice.number}\`} icon="icon-dots-horizontal-line" />} items={moreItems} />
                {balance > 0 ? <Button level="primary" startIcon="icon-bank-note-01-line" onClick={recordPayment}>Record payment</Button> : null}
              </>} />
          )}
          sections={sectionTabs(false)}
        />
      )}
      // Mobile layout: a child screen. Back replaces the trail, More keeps the menu's actions, the Tabs sit under the
      // title and Record payment moves to the Action Bar; Notifications and the account stay on the root screens.
      topNavigation={(
        <TopNavigation type="compact-alt" title={title} controlBar={sectionTabs(true)}
          leading={{ icon: "icon-chevron-left-line-medium", label: "Back", onClick: () => notInDemo("Invoices") /* your router: navigate(-1) */ }}
          trailing={[{ icon: "icon-dots-horizontal-line", label: \`Actions for \${invoice.number}\`, onClick: () => setMoreSheet(true) }]} />
      )}
      actionBar={balance > 0 ? <ActionBar primaryAction={{ label: "Record payment", onClick: recordPayment }} /> : undefined}
      sidePanel={inboxOpen ? (
        <SidePanel type="standard" title="Notifications" open onOpenChange={setInboxOpen}>
          <List aria-label="Notifications">
            {notifications.map((item) => <ListItem key={item.id} title={item.title} caption={item.caption} leading={<DockIcon icon={item.icon} background="subtle" size="md" />} />)}
          </List>
        </SidePanel>
      ) : undefined}
    >
      {/* The Body already pads the page margins: the content sits straight in it, no Container. */}
      <MobileOnly>
        <Stack gap="xs" align="start">
          {statusBadge}
          <Text tone="base">{description}</Text>
        </Stack>
      </MobileOnly>
      {/* Main column + aside; the aside stays beside both tabs. Tablets put its two cards side by side under the
          main column, phones stack everything. */}
      <Grid columns={{ mobile: 1, tablet: 1, desktop: "minmax(0, 2fr) minmax(300px, 1fr)" }} gap="lg" align="start">
        <Stack gap="lg">
          <TabPanel idPrefix="invoice" id="overview" hidden={tab !== "overview"}>
            <Stack gap="lg">
              <Card as="section" aria-labelledby="invoice-lines-title">
                <Stack gap="md">
                  <Heading level={2} textStyle="Heading/Subheading" id="invoice-lines-title">Line items</Heading>
                  <Table aria-labelledby="invoice-lines-title" rows={lines} getRowId={(row) => row.id} columns={columns} />
                  {/* The same inset as the table cells, so terms and amounts line up with the columns above; the
                      short totals stay on one line at every width. */}
                  <Box paddingX="md">
                    <DescriptionList stackBelow={0} items={[
                      { term: "Subtotal", description: money(subtotal) },
                      { term: \`Discount (\${DISCOUNT_RATE * 100}%)\`, description: \`−\${money(discount)}\` },
                      { term: \`Tax (\${TAX_RATE * 100}%)\`, description: money(tax) },
                      { term: "Total", description: money(total), emphasis: true },
                    ]} />
                  </Box>
                </Stack>
              </Card>

              <Card as="section" aria-labelledby="invoice-notes-title">
                <Stack gap="md">
                  <Heading level={2} textStyle="Heading/Subheading" id="invoice-notes-title">Notes</Heading>
                  <DescriptionList layout="stacked" items={[
                    { term: "Message to client", description: "Thanks for trusting us with phase 2 of the Lotus Rewards app. This invoice covers the work we delivered in August." },
                    { term: "Payment instructions", description: \`Bank transfer to \${workspace.name} JSC, Vietcombank account ending 3456. Use \${invoice.number} as the reference.\` },
                  ]} />
                </Stack>
              </Card>
            </Stack>
          </TabPanel>

          <TabPanel idPrefix="invoice" id="activity" hidden={tab !== "activity"}>
            <ListBox theme="shadow">
              <List aria-label="Invoice activity">
                {activity.map((event) => <ListItem key={event.id} title={event.title} caption={event.caption} leading={<DockIcon icon={event.icon} theme={event.theme ?? "neutral"} background="subtle" size="md" />} />)}
              </List>
            </ListBox>
          </TabPanel>
        </Stack>

        <Grid as="aside" aria-label="Payment and client" columns={{ mobile: 1, tablet: 2, desktop: 1 }} gap="lg" align="start">
          <Stack gap="lg">
            {/* The page's one figure, on its one Solid card: what is due, how late it is and the way to chase it. */}
            <Card theme="solid" color="neutral" as="section" aria-labelledby="invoice-payment-title">
              <Stack gap="xl">
                <Stack direction="row" gap="sm" justify="between" align="center">
                  <Heading level={2} textStyle="Heading/Subheading" id="invoice-payment-title">Amount due</Heading>
                  {balance > 0 ? <Badge theme="inverse" leadingIcon={false}>{\`\${invoice.daysOverdue} days overdue\`}</Badge> : null}
                </Stack>
                <Stack gap="2xs">
                  <Text as="span" textStyle="Heading/1" tabularNumbers>{amountDue}</Text>
                  <Text textStyle="Body/Small/Regular" tone="light">
                    {voided ? "This invoice is void and stays in your records. Duplicate it to bill the work again."
                      : balance === 0 ? \`Paid in full. The last payment arrived \${payments.at(-1)?.date}.\`
                      : \`\${paid > 0 ? \`\${client.name} has paid \${money(paid)} so far.\` : \`\${client.name} hasn't paid yet.\`} The last reminder went out \${lastReminder}.\`}
                  </Text>
                </Stack>
                {voided ? <Button level="tertiary" onClick={duplicate}>Duplicate</Button>
                  : balance > 0 ? <Button level="tertiary" onClick={remind}>Send reminder</Button> : null}
              </Stack>
            </Card>
            <Card as="section" aria-label="Payment details">
              <DescriptionList stackBelow={0} items={[
                { term: "Issued", description: invoice.issued },
                { term: "Due", description: invoice.due },
                { term: "Terms", description: invoice.terms },
                { term: "Invoice total", description: money(total) },
                { term: "Paid", description: money(paid) },
              ]} />
            </Card>
          </Stack>

          <Card as="section" aria-labelledby="invoice-client-title">
            <Stack gap="md">
              <Heading level={2} textStyle="Heading/Subheading" id="invoice-client-title">Client</Heading>
              {/* The row pads 0 at the sides, so its text lines up with the heading; its fill hangs 12px outside, inside the card padding. */}
              <List aria-labelledby="invoice-client-title">
                <ListItem title={client.name} caption={client.since} onClick={() => notInDemo(client.name)}
                  leading={<Avatar size="md" shape="square" theme="orange" background="subtle" alt="">{client.initials}</Avatar>}
                  trailing={<Icon name="icon-chevron-right-line" decorative />} />
              </List>
              <DescriptionList layout="stacked" items={[
                { term: "Contact", description: client.contact },
                { term: "Email", description: client.email, action: (
                  <IconButton appearance="flat" level="primary" size="sm" aria-label="Copy email" icon="icon-copy-line"
                    onClick={() => { void navigator.clipboard?.writeText(client.email).catch(() => undefined); toast({ title: "Email copied" }); }} />
                ) },
                { term: "Billing address", description: client.address },
              ]} />
            </Stack>
          </Card>
        </Grid>
      </Grid>

      <ModalForm open={recording} onOpenChange={setRecording} title="Record payment" description={\`\${client.name} · \${money(dueAtOpen)} due\`} onSubmit={payment.handleSubmit}
        primaryAction={{ label: "Record payment" }} secondaryAction={{ label: "Cancel" }}>
        <InputField label="Amount (USD)" inputMode="decimal" autoComplete="off" placeholder="5,000.00" {...payment.field("amount")} />
        <DateField label="Payment date" {...payment.dateField("date")} />
        <SelectField label="Method" options={methods} {...payment.selectField("method")} />
        <InputField label="Reference" labelOptional autoComplete="off" placeholder="FT26273018" {...payment.field("reference")} />
      </ModalForm>

      {/* Mobile layout: the More menu's actions (the ones that are off stay out). */}
      <ActionSheet title={title} entries={moreItems} open={moreSheet} onOpenChange={setMoreSheet} />

      <Dialog open={confirmVoid} onOpenChange={setConfirmVoid} theme="negative" title={\`Void invoice \${invoice.number}?\`}
        description={\`\${client.name} can no longer pay it, and it stays in your records as void. You can't undo this.\`}
        primaryAction={{ label: "Void invoice", level: "danger", onClick: () => {
          setVoided(true);
          setConfirmVoid(false);
          log({ id: "void", title: "Invoice voided", caption: \`By \${signedIn} · Just now\`, icon: "icon-slash-circle-01-line", theme: "red" });
          toast({ title: "Invoice voided" });
        } }}
        // Cancel takes the first focus, so a stray Enter can't void the invoice.
        secondaryAction={{ label: "Cancel", autoFocus: true, onClick: () => setConfirmVoid(false) }} />
    </AppShell>
  );
}
`,bc=e=>e.toLocaleString(`en-US`,{style:`currency`,currency:`USD`}),xc=(e,t)=>`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1 1"><linearGradient id="g" x2="1" y2="1"><stop stop-color="${e}"/><stop offset="1" stop-color="${t}"/></linearGradient><rect width="1" height="1" fill="url(#g)"/></svg>`)}`,Sc={number:`1054`,link:`https://prints.example/orders/1054`,arriving:`Friday, Oct 2`,latest:`Arrived in Ho Chi Minh City at 8:05 am`},Cc=[{id:`placed`,title:`Order placed`,caption:`Sunday at 9:12 am`,icon:`icon-receipt-line`},{id:`printed`,title:`Printed`,caption:`Monday at 11:30 am`,icon:`icon-printer-line`},{id:`shipped`,title:`Shipped`,caption:`Monday at 2:05 pm`,icon:`icon-truck-line`},{id:`delivered`,title:`Delivered`,caption:`Expected Friday by 6:00 pm`,icon:`icon-package-check-line`}],wc=2,Tc=[{id:`dusk`,name:`Dusk gradient print`,detail:`40 × 50 cm · Matte`,qty:1,price:64,picture:xc(`hsl(18 90% 72%)`,`hsl(268 45% 42%)`)},{id:`sea`,name:`Sea glass print`,detail:`30 × 40 cm · Matte`,qty:2,price:42,picture:xc(`hsl(172 50% 78%)`,`hsl(205 60% 40%)`)},{id:`meadow`,name:`Meadow print`,detail:`21 × 30 cm · Gloss`,qty:1,price:28,picture:xc(`hsl(88 45% 75%)`,`hsl(140 40% 32%)`)}],Ec=100,Dc=6,Oc=.08,kc=Tc.reduce((e,t)=>e+t.qty,0),Ac=Tc.reduce((e,t)=>e+t.qty*t.price,0),jc=Ac>=Ec?0:Dc,Mc=Math.round(Ac*Oc*100)/100,Nc=`Visa ending 4242`,Pc={address:[`Alex Duong`,`Apt 12.04, 208 Nguyen Huu Canh`,`Binh Thanh, Ho Chi Minh City`],carrier:`GHN Express`,tracking:`GHN 8364 2917 4502`},Fc=[{id:`hub`,title:`Arrived in Ho Chi Minh City`,caption:`Sorting hub · 8:05 am`,icon:`icon-building-02-line`},{id:`transit`,title:`Left the Hanoi hub`,caption:`Monday at 11:40 pm`,icon:`icon-truck-line`},{id:`pickup`,title:`Picked up in Hanoi`,caption:`Monday at 2:05 pm`,icon:`icon-package-line`}],Ic=[{id:`report`,label:`Report a problem`,icon:`icon-alert-circle-line`},{id:`chat`,label:`Chat with support`,icon:`icon-message-chat-circle-line`},{id:`cancel`,label:`Cancel order`,icon:`icon-x-circle-line`,destructive:!0,disabled:!0,trailing:(0,Y.jsx)(j,{as:`span`,textStyle:`Caption/Regular`,tone:`light`,children:`Already shipped`})}],Lc=[{id:`tracking`,label:`Tracking hasn't updated`},{id:`address`,label:`Wrong delivery address`},{id:`print`,label:`Wrong size or paper`},{id:`other`,label:`Something else`}];function Rc(e){let[t,n]=(0,J.useState)();return(0,J.useLayoutEffect)(()=>{for(let t=e.current?.parentElement;t;t=t.parentElement)if(/(auto|scroll)/.test(getComputedStyle(t).overflowY)){n({current:t});return}n(`window`)},[e]),t}function zc(){let{toast:e}=re(),[t,n]=(0,J.useState)(null),[r,i]=(0,J.useState)(null),a=(0,J.useRef)(null),o=Rc(a),c=async(t,n,r)=>{try{await navigator.clipboard.writeText(t),e({title:n})}catch{e({title:r})}};return(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsxs)(C,{ref:a,topNavigation:(0,Y.jsx)(k,{type:`compact-alt`,scrollRef:o,title:`Order #${Sc.number}`,leading:{icon:`icon-chevron-left-line-medium`,label:`Back`,onClick:()=>e({title:`Orders isn't part of this demo`})},trailing:[{icon:`icon-share-01-line`,label:`Share order`,onClick:()=>void c(Sc.link,`Order link copied`,`Couldn't copy the link`)}]}),actionBar:(0,Y.jsx)(Ge,{primaryAction:{label:`Track package`,onClick:()=>n(`tracking`)},secondaryAction:{label:`Get help`,onClick:()=>n(`help`)}}),children:[(0,Y.jsxs)(M,{gap:`md`,children:[(0,Y.jsx)(Ue,{theme:`solid`,color:`neutral`,children:(0,Y.jsxs)(M,{gap:`lg`,align:`start`,children:[(0,Y.jsx)(Ve,{theme:`inverse`,leadingIcon:!1,children:`Shipped`}),(0,Y.jsxs)(M,{gap:`2xs`,children:[(0,Y.jsx)(V,{level:2,textStyle:`Heading/1`,children:`Arriving ${Sc.arriving}`}),(0,Y.jsx)(j,{tone:`light`,children:Sc.latest})]})]})}),(0,Y.jsx)(Be,{orientation:`vertical`,"aria-label":`Delivery progress`,current:wc,steps:Cc})]}),(0,Y.jsxs)(M,{gap:`xs`,children:[(0,Y.jsx)(V,{level:2,textStyle:`Heading/4`,children:`Prints`}),(0,Y.jsx)(q,{"aria-label":`Prints`,children:Tc.map(e=>(0,Y.jsx)(s,{title:e.name,caption:`${e.detail} · Qty ${e.qty}`,leading:(0,Y.jsx)(Ae,{src:e.picture,alt:``}),trailing:(0,Y.jsx)(j,{as:`span`,textStyle:`Body/Base/Medium`,children:bc(e.qty*e.price)})},e.id))})]}),(0,Y.jsxs)(M,{gap:`md`,children:[(0,Y.jsx)(V,{level:2,textStyle:`Heading/4`,children:`Delivery`}),(0,Y.jsx)(Je,{layout:`stacked`,items:[{term:`Ship to`,description:(0,Y.jsx)(M,{gap:`none`,children:Pc.address.map(e=>(0,Y.jsx)(`span`,{children:e},e))})},{term:`Carrier`,description:Pc.carrier},{term:`Tracking number`,description:Pc.tracking,action:(0,Y.jsx)(l,{appearance:`flat`,level:`primary`,size:`sm`,icon:`icon-copy-line`,"aria-label":`Copy tracking number`,onClick:()=>void c(Pc.tracking,`Tracking number copied`,`Couldn't copy the tracking number`)})}]})]}),(0,Y.jsxs)(M,{gap:`md`,children:[(0,Y.jsx)(V,{level:2,textStyle:`Heading/4`,children:`Payment`}),(0,Y.jsxs)(M,{gap:`lg`,children:[(0,Y.jsx)(Je,{items:[{term:`Subtotal (${W(kc,`print`)})`,description:bc(Ac)},{term:`Shipping`,description:jc?bc(jc):`Free`},{term:`Tax (${Oc*100}%)`,description:bc(Mc)},{term:`Total`,description:bc(Ac+jc+Mc),emphasis:!0}]}),(0,Y.jsx)(Je,{items:[{term:`Paid with`,description:Nc}]})]})]})]}),(0,Y.jsx)(ie,{title:`Track package`,open:t===`tracking`,onOpenChange:e=>n(e?`tracking`:null),children:(0,Y.jsxs)(M,{gap:`xs`,children:[(0,Y.jsxs)(j,{textStyle:`Body/Small/Regular`,tone:`base`,children:[Pc.carrier,` · `,Pc.tracking]}),(0,Y.jsx)(q,{"aria-label":`Package updates`,children:Fc.map(e=>(0,Y.jsx)(s,{title:e.title,caption:e.caption,leading:(0,Y.jsx)(_e,{icon:e.icon,background:`subtle`,size:`md`})},e.id))})]})}),(0,Y.jsx)(ie,{type:`action`,keepOpen:!0,title:`Get help`,items:Ic,open:t===`help`,onOpenChange:e=>n(e?`help`:null),onSelect:t=>{t.id===`report`?(i(null),n(`report`)):(n(null),e({title:`Support chat isn't part of this demo`}))}}),(0,Y.jsxs)(ie,{title:`Report a problem`,open:t===`report`,onOpenChange:e=>n(e?`report`:null),primaryAction:{label:`Send report`,disabled:!r,onClick:()=>{n(null),e({title:`Report sent`,children:`We'll reply by email within a day`})}},children:[(0,Y.jsx)(j,{textStyle:`Body/Small/Regular`,tone:`base`,children:`What went wrong with this order?`}),(0,Y.jsx)(q,{"aria-label":`What went wrong with this order?`,children:Lc.map(e=>(0,Y.jsx)(s,{title:e.label,selected:e.id===r,trailing:e.id===r?(0,Y.jsx)(Re,{name:`icon-check-line`,size:`base`,decorative:!0}):void 0,onClick:()=>i(e.id)},e.id))})]})]})}var Bc=`/**
 * Template: phone order detail (an order in an art-print shop's app; MobileListTemplate lists the same orders). Copy it
 * into your app, then replace the sample data and handlers. Render it inside
 * <ZenProvider typography="mobile" density="comfortable">. Uses only @zen-ds/react components, no custom CSS.
 *
 * - The frame is AppShell's mobile pattern (Top=Bar, Bottom=Actions): a child screen, so no tab bar.
 * - A compact TopNavigation that stays at the top: Back (a left chevron), the order number as the screen's h1, and
 *   Share. It follows the scroll (scrollRef), so a Pale rule separates it from the content running under it.
 * - Delivery status: the arrival day (h2) with the status Badge and the latest update on the screen's one Solid card, and a
 *   vertical Stepper.
 * - Prints (a List with Thumbnails), Delivery (the address, the carrier and the tracking number with Copy) and Payment
 *   (DescriptionList totals closed by the emphasised total, then Paid with). Sections are h2 in Heading/4.
 * - The ActionBar pinned at the bottom (the shell's actionBar): Track package (Primary) opens the carrier's updates; Get
 *   help opens an Action BottomSheet whose Report a problem continues in a pick-one sheet (List + ListItem selected).
 */
import { useLayoutEffect, useRef, useState, type RefObject } from "react";
import {
  ActionBar,
  AppShell,
  Badge,
  BottomSheet,
  Card,
  DescriptionList,
  DockIcon,
  Heading,
  Icon,
  IconButton,
  List,
  ListItem,
  Stack,
  Stepper,
  Text,
  Thumbnail,
  TopNavigation,
  plural,
  useToast,
  type BottomSheetItem,
  type IconName,
  type StepperStep,
} from "@zen-ds/react";

/* ── Sample data: replace with your own ─────────────────────────────── */
const money = (value: number) => value.toLocaleString("en-US", { style: "currency", currency: "USD" });
/** Sample print artwork drawn inline, so the template runs offline. Use your product image URLs instead. */
const picture = (from: string, to: string) => \`data:image/svg+xml,\${encodeURIComponent(\`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1 1"><linearGradient id="g" x2="1" y2="1"><stop stop-color="\${from}"/><stop offset="1" stop-color="\${to}"/></linearGradient><rect width="1" height="1" fill="url(#g)"/></svg>\`)}\`;

/** Today is Wednesday, Sep 30, 2026; times follow the ladder (8:05 am · Monday at 2:05 pm · Sunday at 9:12 am). */
const order = { number: "1054", link: "https://prints.example/orders/1054", arriving: "Friday, Oct 2", latest: "Arrived in Ho Chi Minh City at 8:05 am" };
const steps: StepperStep[] = [
  { id: "placed", title: "Order placed", caption: "Sunday at 9:12 am", icon: "icon-receipt-line" },
  { id: "printed", title: "Printed", caption: "Monday at 11:30 am", icon: "icon-printer-line" },
  { id: "shipped", title: "Shipped", caption: "Monday at 2:05 pm", icon: "icon-truck-line" },
  { id: "delivered", title: "Delivered", caption: "Expected Friday by 6:00 pm", icon: "icon-package-check-line" },
];
const CURRENT_STEP = 2;

const items = [
  { id: "dusk", name: "Dusk gradient print", detail: "40 × 50 cm · Matte", qty: 1, price: 64, picture: picture("hsl(18 90% 72%)", "hsl(268 45% 42%)") },
  { id: "sea", name: "Sea glass print", detail: "30 × 40 cm · Matte", qty: 2, price: 42, picture: picture("hsl(172 50% 78%)", "hsl(205 60% 40%)") },
  { id: "meadow", name: "Meadow print", detail: "21 × 30 cm · Gloss", qty: 1, price: 28, picture: picture("hsl(88 45% 75%)", "hsl(140 40% 32%)") },
];
/** Orders from $100 ship free; smaller ones pay a flat rate. Tax is 8% of the prints. */
const FREE_SHIPPING_FROM = 100;
const SHIPPING_FEE = 6;
const TAX_RATE = 0.08;
const count = items.reduce((sum, item) => sum + item.qty, 0);
const subtotal = items.reduce((sum, item) => sum + item.qty * item.price, 0);
const shipping = subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_FEE;
const tax = Math.round(subtotal * TAX_RATE * 100) / 100;
const paidWith = "Visa ending 4242";

const delivery = {
  address: ["Alex Duong", "Apt 12.04, 208 Nguyen Huu Canh", "Binh Thanh, Ho Chi Minh City"],
  carrier: "GHN Express",
  tracking: "GHN 8364 2917 4502",
};
/** The carrier's scans, newest first. */
const updates: { id: string; title: string; caption: string; icon: IconName }[] = [
  { id: "hub", title: "Arrived in Ho Chi Minh City", caption: "Sorting hub · 8:05 am", icon: "icon-building-02-line" },
  { id: "transit", title: "Left the Hanoi hub", caption: "Monday at 11:40 pm", icon: "icon-truck-line" },
  { id: "pickup", title: "Picked up in Hanoi", caption: "Monday at 2:05 pm", icon: "icon-package-line" },
];

const helpItems = [
  { id: "report", label: "Report a problem", icon: "icon-alert-circle-line" },
  { id: "chat", label: "Chat with support", icon: "icon-message-chat-circle-line" },
  // A disabled option says why in its trailing hint.
  { id: "cancel", label: "Cancel order", icon: "icon-x-circle-line", destructive: true, disabled: true, trailing: <Text as="span" textStyle="Caption/Regular" tone="light">Already shipped</Text> },
] satisfies BottomSheetItem[];
const problems = [
  { id: "tracking", label: "Tracking hasn't updated" },
  { id: "address", label: "Wrong delivery address" },
  { id: "print", label: "Wrong size or paper" },
  { id: "other", label: "Something else" },
];

type Sheet = "tracking" | "help" | "report";

/** The element that scrolls this screen (the nearest scrolling ancestor, else the window), so the bar can show its
 * scroll-edge rule once content runs under it. Unset until the screen has mounted. */
function useScroller(anchor: RefObject<HTMLElement | null>) {
  const [scroller, setScroller] = useState<RefObject<HTMLElement | null> | "window">();
  useLayoutEffect(() => {
    for (let node = anchor.current?.parentElement; node; node = node.parentElement) {
      if (/(auto|scroll)/.test(getComputedStyle(node).overflowY)) {
        setScroller({ current: node });
        return;
      }
    }
    setScroller("window");
  }, [anchor]);
  return scroller;
}

export function MobileDetailTemplate() {
  const { toast } = useToast();
  const [sheet, setSheet] = useState<Sheet | null>(null);
  const [problem, setProblem] = useState<string | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const scroller = useScroller(rootRef);

  /** Copies to the clipboard, then says whether it worked. */
  const copy = async (text: string, done: string, failed: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast({ title: done });
    } catch {
      toast({ title: failed });
    }
  };
  const sendReport = () => {
    setSheet(null);
    toast({ title: "Report sent", children: "We'll reply by email within a day" });
  };

  return (
    <>
      {/* The Bar pattern with Bottom=Actions: the TopNavigation stays at the top, the Body holds the sections at the
          phone's margins (Layout-Mobile/Section-Gap apart), the ActionBar stays at the bottom. */}
      <AppShell ref={rootRef}
        // The compact bar title is the screen's h1 (in the bar style), so the content starts at h2. Your router also sets
        // document.title to it: "Order #1054 · Your app". scrollRef draws the bar's Pale rule while content runs under it.
        topNavigation={(
          <TopNavigation type="compact-alt" scrollRef={scroller} title={\`Order #\${order.number}\`}
            leading={{ icon: "icon-chevron-left-line-medium", label: "Back", onClick: () => toast({ title: "Orders isn't part of this demo" }) /* your router: navigate(-1) */ }}
            trailing={[{ icon: "icon-share-01-line", label: "Share order", onClick: () => void copy(order.link, "Order link copied", "Couldn't copy the link") }]} />
        )}
        // Footer CTA: Large and full width, Primary on top; it clears the home indicator.
        actionBar={(
          <ActionBar
            primaryAction={{ label: "Track package", onClick: () => setSheet("tracking") }}
            secondaryAction={{ label: "Get help", onClick: () => setSheet("help") }} />
        )}
      >
        <Stack gap="md">
          {/* The answer people open the screen for, on its one Solid card. */}
          <Card theme="solid" color="neutral">
            <Stack gap="lg" align="start">
              <Badge theme="inverse" leadingIcon={false}>Shipped</Badge>
              <Stack gap="2xs">
                <Heading level={2} textStyle="Heading/1">{\`Arriving \${order.arriving}\`}</Heading>
                <Text tone="light">{order.latest}</Text>
              </Stack>
            </Stack>
          </Card>
          <Stepper orientation="vertical" aria-label="Delivery progress" current={CURRENT_STEP} steps={steps} />
        </Stack>

        <Stack gap="xs">
          <Heading level={2} textStyle="Heading/4">Prints</Heading>
          <List aria-label="Prints">
            {items.map((item) => (
              <ListItem key={item.id} title={item.name} caption={\`\${item.detail} · Qty \${item.qty}\`}
                leading={<Thumbnail src={item.picture} alt="" />}
                trailing={<Text as="span" textStyle="Body/Base/Medium">{money(item.qty * item.price)}</Text>} />
            ))}
          </List>
        </Stack>

        <Stack gap="md">
          <Heading level={2} textStyle="Heading/4">Delivery</Heading>
          <DescriptionList layout="stacked" items={[
            // An address reads as a postal block: one line each for the name, the street and the city.
            { term: "Ship to", description: <Stack gap="none">{delivery.address.map((line) => <span key={line}>{line}</span>)}</Stack> },
            { term: "Carrier", description: delivery.carrier },
            { term: "Tracking number", description: delivery.tracking, action: (
              <IconButton appearance="flat" level="primary" size="sm" icon="icon-copy-line" aria-label="Copy tracking number"
                onClick={() => void copy(delivery.tracking, "Tracking number copied", "Couldn't copy the tracking number")} />
            ) },
          ]} />
        </Stack>

        {/* The receipt closes the screen: the total is the one emphasised row; how it was paid sits apart below it. */}
        <Stack gap="md">
          <Heading level={2} textStyle="Heading/4">Payment</Heading>
          <Stack gap="lg">
            <DescriptionList items={[
              { term: \`Subtotal (\${plural(count, "print")})\`, description: money(subtotal) },
              { term: "Shipping", description: shipping ? money(shipping) : "Free" },
              { term: \`Tax (\${TAX_RATE * 100}%)\`, description: money(tax) },
              { term: "Total", description: money(subtotal + shipping + tax), emphasis: true },
            ]} />
            <DescriptionList items={[{ term: "Paid with", description: paidWith }]} />
          </Stack>
        </Stack>
      </AppShell>

      <BottomSheet title="Track package" open={sheet === "tracking"} onOpenChange={(open) => setSheet(open ? "tracking" : null)}>
        <Stack gap="xs">
          <Text textStyle="Body/Small/Regular" tone="base">{delivery.carrier} · {delivery.tracking}</Text>
          <List aria-label="Package updates">
            {updates.map((update) => (
              <ListItem key={update.id} title={update.title} caption={update.caption}
                leading={<DockIcon icon={update.icon} background="subtle" size="md" />} />
            ))}
          </List>
        </Stack>
      </BottomSheet>

      {/* keepOpen: the choice decides what comes next, so Report a problem replaces this sheet instead of stacking. */}
      <BottomSheet type="action" keepOpen title="Get help" items={helpItems}
        open={sheet === "help"} onOpenChange={(open) => setSheet(open ? "help" : null)}
        onSelect={(item) => {
          if (item.id === "report") {
            setProblem(null);
            setSheet("report");
          } else {
            setSheet(null);
            toast({ title: "Support chat isn't part of this demo" });
          }
        }} />

      {/* Pick one: a List of ListItems; the selected row is marked and gets a check. The question above the choices says
          why Send report waits for one. */}
      <BottomSheet title="Report a problem" open={sheet === "report"} onOpenChange={(open) => setSheet(open ? "report" : null)}
        primaryAction={{ label: "Send report", disabled: !problem, onClick: sendReport }}>
        <Text textStyle="Body/Small/Regular" tone="base">What went wrong with this order?</Text>
        <List aria-label="What went wrong with this order?">
          {problems.map((option) => (
            <ListItem key={option.id} title={option.label} selected={option.id === problem}
              trailing={option.id === problem ? <Icon name="icon-check-line" size="base" decorative /> : undefined}
              onClick={() => setProblem(option.id)} />
          ))}
        </List>
      </BottomSheet>
    </>
  );
}
`,Vc=`2026-09-30`,Hc=`2026-09-30T10:45`,Uc=[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`],Wc=[`Sunday`,`Monday`,`Tuesday`,`Wednesday`,`Thursday`,`Friday`,`Saturday`],Gc=864e5;function Kc(e){if(e instanceof Date)return new Date(e.getTime());let[t,n=`00:00`]=e.split(`T`),[r,i,a]=t.split(`-`).map(Number),[o,s]=n.split(`:`).map(Number);return new Date(r,i-1,a,o,s)}function qc(e){return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}`}var Jc=e=>{let t=Kc(e);return t.setHours(0,0,0,0),t};function Yc(e,t=Vc){return Math.round((Jc(e).getTime()-Jc(t).getTime())/Gc)}function Z(e,{year:t=!0,weekday:n=!1}={}){let r=Kc(e),i=`${Uc[r.getMonth()]} ${r.getDate()}${t?`, ${r.getFullYear()}`:``}`;return n?`${Wc[r.getDay()].slice(0,3)}, ${i}`:i}function Xc(e){let t=Kc(e),n=t.getHours();return`${n%12||12}:${String(t.getMinutes()).padStart(2,`0`)} ${n<12?`am`:`pm`}`}function Zc(e,t){let n=Kc(e),r=Kc(t);return qc(n)===qc(r)?Z(n):`${Z(n,{year:n.getFullYear()!==r.getFullYear()})} – ${Z(r)}`}function Qc(e,t=Hc){let n=Kc(e),r=Math.floor((Kc(t).getTime()-n.getTime())/6e4);if(r>=0&&r<1)return`Just now`;if(r>=1&&r<60)return`${r} ${r===1?`minute`:`minutes`} ago`;let i=-Yc(n,t),a=Xc(n);return i===0?a:i===1?`Yesterday at ${a}`:i===-1?`Tomorrow at ${a}`:i>1&&i<7?`${Wc[n.getDay()]} at ${a}`:n.getFullYear()===Kc(t).getFullYear()?`${Z(n,{year:!1})} at ${a}`:Z(n)}var $c=new Intl.NumberFormat(`en-US`,{style:`currency`,currency:`USD`}),el=new Intl.NumberFormat(`en-US`,{style:`currency`,currency:`USD`,minimumFractionDigits:0,maximumFractionDigits:0}),tl=new Intl.NumberFormat(`en-US`,{style:`currency`,currency:`USD`,notation:`compact`,maximumFractionDigits:1});function Q(e,{compact:t=!1,cents:n=!0}={}){return t&&Math.abs(e)>=1e3?tl.format(e):(n?$c:el).format(e)}function nl(e){return`${e.toLocaleString(`en-US`,{maximumFractionDigits:1})} ${e===1?`day`:`days`}`}var rl={name:`Đìzai Studio`,email:`hello@dizai.studio`,logo:nt,plan:`Pro`,headcount:48,offices:[`Ho Chi Minh City`,`Hanoi`]},il={design:{id:`design`,name:`Design`,lead:`alex`,headcount:9,icon:`icon-pen-tool-02-line`,theme:`violet`},engineering:{id:`engineering`,name:`Engineering`,lead:`gia`,headcount:20,icon:`icon-terminal-square-line`,theme:`blue`},product:{id:`product`,name:`Product`,lead:`hana`,headcount:6,icon:`icon-rocket-line`,theme:`orange`},marketing:{id:`marketing`,name:`Marketing`,lead:`priya`,headcount:6,icon:`icon-presentation-chart-line`,theme:`pink`},operations:{id:`operations`,name:`Operations`,lead:`linh`,headcount:7,icon:`icon-building-02-line`,theme:`green`}},al=Object.values(il),ol=[`Vietnam`,`Singapore`,`United States`,`United Kingdom`,`Germany`],sl={alex:{id:`alex`,name:`Alex Duong`,initials:`AD`,role:`Design Lead`,team:`design`,email:`alex.duong@dizai.studio`,city:`Ho Chi Minh City`,country:`Vietnam`,theme:`blue`,photo:tt,manager:`khoa`,joined:`2021-03-15`},bao:{id:`bao`,name:`Bao Nguyen`,initials:`BN`,role:`Product Designer`,team:`design`,email:`bao.nguyen@dizai.studio`,city:`Ho Chi Minh City`,country:`Vietnam`,theme:`green`,manager:`alex`,joined:`2023-06-01`},chi:{id:`chi`,name:`Chi Tran`,initials:`CT`,role:`UX Researcher`,team:`design`,email:`chi.tran@dizai.studio`,city:`Hanoi`,country:`Vietnam`,theme:`pink`,manager:`alex`,joined:`2022-09-12`},em:{id:`em`,name:`Em Pham`,initials:`EP`,role:`Brand Designer`,team:`design`,email:`em.pham@dizai.studio`,city:`Ho Chi Minh City`,country:`Vietnam`,theme:`orange`,manager:`alex`,joined:`2024-02-19`},"minh-anh":{id:`minh-anh`,name:`Minh Anh Vo`,initials:`MV`,role:`Motion Designer`,team:`design`,email:`minhanh.vo@dizai.studio`,city:`Ho Chi Minh City`,country:`Vietnam`,theme:`violet`,manager:`alex`,joined:`2025-04-07`},lena:{id:`lena`,name:`Lena Fischer`,initials:`LF`,role:`Product Designer`,team:`design`,email:`lena.fischer@dizai.studio`,city:`Berlin`,country:`Germany`,theme:`cyan`,manager:`alex`,joined:`2024-10-01`},gia:{id:`gia`,name:`Gia Pham`,initials:`GP`,role:`Engineering Lead`,team:`engineering`,email:`gia.pham@dizai.studio`,city:`Hanoi`,country:`Vietnam`,theme:`indigo`,manager:`khoa`,joined:`2020-08-03`},duy:{id:`duy`,name:`Duy Le`,initials:`DL`,role:`Frontend Engineer`,team:`engineering`,email:`duy.le@dizai.studio`,city:`Ho Chi Minh City`,country:`Vietnam`,theme:`teal`,manager:`gia`,joined:`2023-01-09`},james:{id:`james`,name:`James Carter`,initials:`JC`,role:`Senior Backend Engineer`,team:`engineering`,email:`james.carter@dizai.studio`,city:`London`,country:`United Kingdom`,theme:`brown`,manager:`gia`,joined:`2022-05-16`},hana:{id:`hana`,name:`Hana Kim`,initials:`HK`,role:`Product Manager`,team:`product`,email:`hana.kim@dizai.studio`,city:`Ho Chi Minh City`,country:`Vietnam`,theme:`plum`,manager:`khoa`,joined:`2022-11-21`},priya:{id:`priya`,name:`Priya Raman`,initials:`PR`,role:`Marketing Lead`,team:`marketing`,email:`priya.raman@dizai.studio`,city:`Singapore`,country:`Singapore`,theme:`crimson`,manager:`khoa`,joined:`2023-08-14`},daniel:{id:`daniel`,name:`Daniel Brooks`,initials:`DB`,role:`Partnerships Manager`,team:`marketing`,email:`daniel.brooks@dizai.studio`,city:`New York`,country:`United States`,theme:`purple`,manager:`priya`,joined:`2025-01-13`},linh:{id:`linh`,name:`Linh Hoang`,initials:`LH`,role:`People Partner`,team:`operations`,email:`linh.hoang@dizai.studio`,city:`Ho Chi Minh City`,country:`Vietnam`,theme:`yellow`,manager:`khoa`,joined:`2021-07-05`},thu:{id:`thu`,name:`Thu Bui`,initials:`TB`,role:`Finance Manager`,team:`operations`,email:`thu.bui@dizai.studio`,city:`Ho Chi Minh City`,country:`Vietnam`,theme:`red`,manager:`khoa`,joined:`2021-01-11`},khoa:{id:`khoa`,name:`Khoa Dang`,initials:`KD`,role:`Managing Director`,team:`operations`,email:`khoa.dang@dizai.studio`,city:`Ho Chi Minh City`,country:`Vietnam`,theme:`neutral`,joined:`2019-05-02`}},cl=Object.values(sl),ll=sl.alex;function ul(e){return e.photo?{theme:`photo`,src:e.photo,alt:e.name}:{theme:e.theme,alt:e.name,children:e.initials}}var dl=[{country:`Vietnam`,region:`Nationwide`,headcount:42,active:!0},{country:`Singapore`,region:`Nationwide`,headcount:2,active:!0},{country:`United States`,region:`Federal`,headcount:1,active:!0},{country:`United Kingdom`,region:`England`,headcount:1,active:!0},{country:`Germany`,region:`Berlin`,headcount:2,active:!0}],$=(e,t,n,r=n,i)=>({id:`${e.toLowerCase().replace(/\s+/g,`-`)}-${n}`,country:e,name:t,start:n,end:r,inLieu:i}),fl=[$(`Vietnam`,`New Year's Day`,`2026-01-01`),$(`Vietnam`,`Lunar New Year (Tết)`,`2026-02-16`,`2026-02-20`),$(`Vietnam`,`Hung Kings' Commemoration Day`,`2026-04-26`,`2026-04-26`,`2026-04-27`),$(`Vietnam`,`Reunification Day`,`2026-04-30`),$(`Vietnam`,`International Labour Day`,`2026-05-01`),$(`Vietnam`,`National Day`,`2026-09-01`,`2026-09-02`),$(`Vietnam`,`Vietnam Culture Day`,`2026-11-24`),$(`Singapore`,`New Year's Day`,`2026-01-01`),$(`Singapore`,`Chinese New Year`,`2026-02-17`,`2026-02-18`),$(`Singapore`,`Hari Raya Puasa`,`2026-03-21`),$(`Singapore`,`Good Friday`,`2026-04-03`),$(`Singapore`,`Labour Day`,`2026-05-01`),$(`Singapore`,`Hari Raya Haji`,`2026-05-27`),$(`Singapore`,`Vesak Day`,`2026-05-31`,`2026-05-31`,`2026-06-01`),$(`Singapore`,`National Day`,`2026-08-09`,`2026-08-09`,`2026-08-10`),$(`Singapore`,`Deepavali`,`2026-11-08`,`2026-11-08`,`2026-11-09`),$(`Singapore`,`Christmas Day`,`2026-12-25`),$(`United States`,`New Year's Day`,`2026-01-01`),$(`United States`,`Martin Luther King Jr. Day`,`2026-01-19`),$(`United States`,`Presidents' Day`,`2026-02-16`),$(`United States`,`Memorial Day`,`2026-05-25`),$(`United States`,`Juneteenth`,`2026-06-19`),$(`United States`,`Independence Day`,`2026-07-04`,`2026-07-04`,`2026-07-03`),$(`United States`,`Labor Day`,`2026-09-07`),$(`United States`,`Columbus Day`,`2026-10-12`),$(`United States`,`Veterans Day`,`2026-11-11`),$(`United States`,`Thanksgiving Day`,`2026-11-26`),$(`United States`,`Christmas Day`,`2026-12-25`),$(`United Kingdom`,`New Year's Day`,`2026-01-01`),$(`United Kingdom`,`Good Friday`,`2026-04-03`),$(`United Kingdom`,`Easter Monday`,`2026-04-06`),$(`United Kingdom`,`Early May bank holiday`,`2026-05-04`),$(`United Kingdom`,`Spring bank holiday`,`2026-05-25`),$(`United Kingdom`,`Summer bank holiday`,`2026-08-31`),$(`United Kingdom`,`Christmas Day`,`2026-12-25`),$(`United Kingdom`,`Boxing Day`,`2026-12-26`,`2026-12-26`,`2026-12-28`),$(`Germany`,`New Year's Day`,`2026-01-01`),$(`Germany`,`Good Friday`,`2026-04-03`),$(`Germany`,`Easter Monday`,`2026-04-06`),$(`Germany`,`Labour Day`,`2026-05-01`),$(`Germany`,`Ascension Day`,`2026-05-14`),$(`Germany`,`Whit Monday`,`2026-05-25`),$(`Germany`,`German Unity Day`,`2026-10-03`),$(`Germany`,`Christmas Day`,`2026-12-25`),$(`Germany`,`St. Stephen's Day`,`2026-12-26`)],pl=e=>e.getDay()===0||e.getDay()===6;function ml(e){let t=[];for(let n=Kc(e.start),r=Kc(e.end);n<=r;n.setDate(n.getDate()+1))pl(n)||t.push(qc(n));return e.inLieu&&t.push(e.inLieu),t}function hl(e,t=fl){return t.filter(t=>t.country===e).sort((e,t)=>e.start.localeCompare(t.start))}function gl(e,t=Vc,n=fl){return hl(e,n).find(e=>(e.inLieu??e.end)>=t)}function _l(e,t,n,r=fl){let i=new Set(n?hl(n,r).flatMap(ml):[]),a=0;for(let n=Jc(e),r=Jc(t);n<=r;n.setDate(n.getDate()+1))!pl(n)&&!i.has(qc(n))&&(a+=1);return a}var vl={annual:{id:`annual`,name:`Annual leave`,emoji:`🏝️`,paid:!0,allowance:15,description:`Holidays and rest, booked two weeks ahead for five days or more.`,active:!0},sick:{id:`sick`,name:`Sick leave`,emoji:`🤒`,paid:!0,allowance:10,description:`Illness or a medical appointment, with a doctor's note after two days.`,active:!0},family:{id:`family`,name:`Family leave`,emoji:`🏡`,paid:!0,allowance:3,description:`Weddings, funerals and family emergencies.`,active:!0},study:{id:`study`,name:`Study leave`,emoji:`📚`,paid:!0,allowance:3,description:`Courses, conferences and exams that grow your craft.`,active:!0},unpaid:{id:`unpaid`,name:`Unpaid leave`,emoji:`🧳`,paid:!1,allowance:30,description:`Extended time away, agreed with your lead first.`,active:!0}},yl=Object.values(vl),bl=[`Pending`,`Approved`,`Declined`,`Cancelled`],xl={Pending:`yellow`,Approved:`green`,Declined:`red`,Cancelled:`neutral`},Sl=[{id:`leave-14`,person:`bao`,kind:`annual`,start:`2026-10-12`,end:`2026-10-14`,status:`Pending`,submitted:`2026-09-30T09:24`,note:`Moving to a new apartment.`},{id:`leave-13`,person:`duy`,kind:`unpaid`,start:`2026-11-02`,end:`2026-11-13`,status:`Pending`,submitted:`2026-09-29T18:30`,note:`Caring for my father after his surgery.`},{id:`leave-12`,person:`chi`,kind:`sick`,start:`2026-09-29`,end:`2026-09-30`,status:`Approved`,submitted:`2026-09-29T07:52`,decided:`2026-09-29T08:30`,note:`Flu.`},{id:`leave-11`,person:`alex`,kind:`annual`,start:`2026-12-28`,end:`2026-12-31`,status:`Pending`,submitted:`2026-09-28T15:20`,note:`Year-end break with family.`},{id:`leave-10`,person:`em`,kind:`family`,start:`2026-10-05`,end:`2026-10-07`,status:`Pending`,submitted:`2026-09-25T11:02`,note:`My sister's wedding in Hue.`},{id:`leave-09`,person:`priya`,kind:`sick`,start:`2026-09-22`,end:`2026-09-22`,half:`afternoon`,status:`Approved`,submitted:`2026-09-22T12:10`,decided:`2026-09-22T12:40`,note:`Dentist appointment.`},{id:`leave-08`,person:`minh-anh`,kind:`annual`,start:`2026-10-19`,end:`2026-10-23`,status:`Declined`,submitted:`2026-09-21T14:12`,decided:`2026-09-22T09:40`,note:`Trip to Phu Quoc.`,reply:`I'm out that week too. Could you take Oct 26 – Oct 30?`},{id:`leave-07`,person:`daniel`,kind:`annual`,start:`2026-11-25`,end:`2026-11-27`,status:`Approved`,submitted:`2026-09-14T17:05`,decided:`2026-09-15T09:12`,note:`Thanksgiving with family.`},{id:`leave-06`,person:`alex`,kind:`annual`,start:`2026-10-19`,end:`2026-10-23`,status:`Approved`,submitted:`2026-09-02T09:30`,decided:`2026-09-03T10:10`,note:`Trip to Japan.`},{id:`leave-05`,person:`lena`,kind:`annual`,start:`2026-09-28`,end:`2026-10-02`,status:`Approved`,submitted:`2026-08-31T10:00`,decided:`2026-08-31T13:25`,note:`Hiking in the Alps.`},{id:`leave-04`,person:`alex`,kind:`family`,start:`2026-09-03`,end:`2026-09-04`,status:`Cancelled`,submitted:`2026-08-24T16:45`,decided:`2026-08-31T09:00`,note:`Cousin's wedding in Can Tho.`},{id:`leave-03`,person:`alex`,kind:`annual`,start:`2026-08-17`,end:`2026-08-21`,status:`Declined`,submitted:`2026-07-27T09:10`,decided:`2026-07-28T11:20`,note:`Beach week in Nha Trang.`,reply:`That's the Lumen launch week. Could you move it to October?`},{id:`leave-02`,person:`alex`,kind:`annual`,start:`2026-07-20`,end:`2026-07-24`,status:`Approved`,submitted:`2026-06-15T10:05`,decided:`2026-06-15T14:30`,note:`Family trip to Da Lat.`},{id:`leave-01`,person:`alex`,kind:`sick`,start:`2026-06-08`,end:`2026-06-08`,status:`Approved`,submitted:`2026-06-08T07:40`,decided:`2026-06-08T08:15`,note:`Fever.`}];function Cl(e,t,n,r){return r?.5:_l(t,n,sl[e].country)}var wl=Sl.map(e=>({...e,days:Cl(e.person,e.start,e.end,e.half),approver:sl[e.person].manager??e.person}));function Tl(e=wl,t=ll.id,n=yl){let r=e.filter(e=>e.person===t&&e.start.startsWith(`2026`)),i=(e,t)=>r.filter(n=>n.kind===e&&t(n)).reduce((e,t)=>e+t.days,0);return n.map(e=>{let t=i(e.id,e=>e.status===`Approved`&&e.start<=`2026-09-30`),n=i(e.id,e=>e.status===`Approved`&&e.start>`2026-09-30`);return{kind:e.id,allowance:e.allowance,used:t,planned:n,pending:i(e.id,e=>e.status===`Pending`),available:e.allowance-t-n}})}var El=Tl();function Dl(e=Vc,t=wl){return t.filter(t=>t.status===`Approved`&&t.start<=e&&t.end>=e)}var Ol={equipment:{id:`equipment`,name:`Equipment`,icon:`icon-laptop-line`,theme:`blue`,limit:1500},software:{id:`software`,name:`Software`,icon:`icon-terminal-browser-line`,theme:`violet`},travel:{id:`travel`,name:`Travel`,icon:`icon-plane-line`,theme:`cyan`},transport:{id:`transport`,name:`Local transport`,icon:`icon-car-01-line`,theme:`teal`,limit:100},meals:{id:`meals`,name:`Meals & entertainment`,icon:`icon-restaurant-line`,theme:`orange`,limit:150},team:{id:`team`,name:`Team events`,icon:`icon-users-line`,theme:`pink`,limit:400},learning:{id:`learning`,name:`Learning`,icon:`icon-graduation-hat-line`,theme:`green`,limit:500}},kl=Object.values(Ol),Al=[`Draft`,`Submitted`,`Approved`,`Paid`,`Rejected`],jl={Draft:`neutral`,Submitted:`yellow`,Approved:`blue`,Paid:`green`,Rejected:`red`},Ml=[{id:`EXP-1052`,person:`alex`,title:`Taxi to the Lumen workshop`,merchant:`Grab`,category:`transport`,amount:14.8,spent:`2026-09-29`,status:`Draft`,receipt:`grab-sep-29.jpg`},{id:`EXP-1051`,person:`chi`,title:`Rides to user interviews`,merchant:`Grab`,category:`transport`,amount:38.6,spent:`2026-09-24`,submitted:`2026-09-29T17:40`,status:`Submitted`,receipt:`grab-rides-sep.pdf`,note:`Four interviews across Hanoi.`},{id:`EXP-1050`,person:`alex`,title:`Flights to the Hanoi studio`,merchant:`Vietnam Airlines`,category:`travel`,amount:214.6,spent:`2026-09-21`,submitted:`2026-09-25T16:10`,status:`Submitted`,receipt:`vna-e-ticket.pdf`},{id:`EXP-1049`,person:`alex`,title:`Hotel for the Hanoi studio visit`,merchant:`Somerset West Point Hanoi`,category:`travel`,amount:286,spent:`2026-09-23`,submitted:`2026-09-25T16:14`,status:`Submitted`,receipt:`somerset-invoice.pdf`,note:`Two nights.`},{id:`EXP-1048`,person:`em`,title:`Adobe Creative Cloud, October`,merchant:`Adobe`,category:`software`,amount:59.99,spent:`2026-09-28`,submitted:`2026-09-28T09:30`,status:`Submitted`,receipt:`adobe-oct.pdf`},{id:`EXP-1047`,person:`bao`,title:`Drawing tablet`,merchant:`Wacom`,category:`equipment`,amount:379,spent:`2026-09-19`,submitted:`2026-09-25T14:15`,status:`Submitted`,receipt:`wacom-order.pdf`},{id:`EXP-1046`,person:`alex`,title:`Figma seats, Q4`,merchant:`Figma`,category:`software`,amount:165,spent:`2026-09-15`,submitted:`2026-09-15T11:00`,status:`Approved`,decided:`2026-09-16T09:05`,receipt:`figma-q4.pdf`},{id:`EXP-1045`,person:`minh-anh`,title:`Motion design course`,merchant:`Domestika`,category:`learning`,amount:24.9,spent:`2026-09-11`,submitted:`2026-09-11T20:30`,status:`Approved`,decided:`2026-09-14T10:00`,receipt:`domestika.pdf`},{id:`EXP-1044`,person:`lena`,title:`Train to the Hamburg workshop`,merchant:`Deutsche Bahn`,category:`travel`,amount:142.8,spent:`2026-09-03`,submitted:`2026-09-04T08:50`,status:`Paid`,decided:`2026-09-04T15:20`,paid:`2026-09-15`,receipt:`db-ticket.pdf`},{id:`EXP-1043`,person:`duy`,title:`Mechanical keyboard`,merchant:`Keychron`,category:`equipment`,amount:189,spent:`2026-08-30`,submitted:`2026-08-31T10:20`,status:`Rejected`,decided:`2026-09-01T09:00`,receipt:`keychron.pdf`,reply:`Keyboards come from IT. Order one from the equipment catalogue instead.`},{id:`EXP-1042`,person:`alex`,title:`Design team dinner`,merchant:`Pizza 4P's`,category:`team`,amount:229,spent:`2026-08-28`,submitted:`2026-08-29T10:00`,status:`Paid`,decided:`2026-08-31T09:30`,paid:`2026-09-10`,receipt:`pizza-4ps.jpg`,note:`Nine people, end of the Lumen sprint.`},{id:`EXP-1041`,person:`daniel`,title:`Lunch with Kestrel Health`,merchant:`The Smith`,category:`meals`,amount:142,spent:`2026-08-26`,submitted:`2026-08-27T09:15`,status:`Approved`,decided:`2026-08-27T16:40`,receipt:`the-smith.jpg`},{id:`EXP-1040`,person:`priya`,title:`Tech in Asia conference pass`,merchant:`Tech in Asia`,category:`learning`,amount:349,spent:`2026-08-19`,submitted:`2026-08-19T13:00`,status:`Paid`,decided:`2026-08-20T10:30`,paid:`2026-09-01`,receipt:`tia-pass.pdf`},{id:`EXP-1039`,person:`alex`,title:`Dinner with the Lumen team`,merchant:`Cục Gạch Quán`,category:`meals`,amount:186.5,spent:`2026-08-14`,submitted:`2026-08-17T09:40`,status:`Rejected`,decided:`2026-08-18T10:15`,receipt:`cuc-gach.jpg`,reply:`Client dinners are capped at $150. Resubmit up to the limit.`},{id:`EXP-1038`,person:`alex`,title:`USB-C hub and display cable`,merchant:`FPT Shop`,category:`equipment`,amount:64.9,spent:`2026-08-12`,submitted:`2026-08-12T15:30`,status:`Paid`,decided:`2026-08-13T09:00`,paid:`2026-08-25`,receipt:`fpt-shop.pdf`},{id:`EXP-1037`,person:`alex`,title:`UX course membership`,merchant:`Interaction Design Foundation`,category:`learning`,amount:199,spent:`2026-07-14`,submitted:`2026-07-14T11:20`,status:`Paid`,decided:`2026-07-15T10:00`,paid:`2026-07-30`,receipt:`idf-membership.pdf`}].map(e=>({...e,approver:sl[e.person].manager??e.person})),Nl=[{team:`design`,quarter:`Q3 2026`,budget:12e3,spent:11426.4,committed:480},{team:`engineering`,quarter:`Q3 2026`,budget:28e3,spent:24915.75,committed:1260},{team:`product`,quarter:`Q3 2026`,budget:8e3,spent:6120,committed:0},{team:`marketing`,quarter:`Q3 2026`,budget:15e3,spent:15842.3,committed:349},{team:`operations`,quarter:`Q3 2026`,budget:1e4,spent:7356.2,committed:212},{team:`design`,quarter:`Q4 2026`,budget:12500,spent:0,committed:2340},{team:`engineering`,quarter:`Q4 2026`,budget:3e4,spent:0,committed:6480},{team:`product`,quarter:`Q4 2026`,budget:8e3,spent:0,committed:950},{team:`marketing`,quarter:`Q4 2026`,budget:18e3,spent:0,committed:4200},{team:`operations`,quarter:`Q4 2026`,budget:1e4,spent:0,committed:1150}],Pl=[{month:`2026-04`,label:`Apr`,spend:{equipment:4096.6,software:5438.34,travel:3089.31,transport:948.21,meals:2826.89,team:1646.51,learning:1794.49}},{month:`2026-05`,label:`May`,spend:{equipment:4624.08,software:5542.59,travel:3434.91,transport:970.91,meals:3151.74,team:1739.31,learning:1812.36}},{month:`2026-06`,label:`Jun`,spend:{equipment:4183.22,software:5008.16,travel:3740.81,transport:938.91,meals:2982.62,team:1667.62,learning:1889.26}},{month:`2026-07`,label:`Jul`,spend:{equipment:3609.35,software:6138.91,travel:4046.64,transport:924.46,meals:2871.92,team:1897.2,learning:1891.72}},{month:`2026-08`,label:`Aug`,spend:{equipment:4078.67,software:5515.94,travel:3736.14,transport:976.27,meals:2636.63,team:1915.56,learning:2055.89}},{month:`2026-09`,label:`Sep`,spend:{equipment:4398.56,software:6304.61,travel:3858.03,transport:1071.3,meals:3621.54,team:1827.77,learning:2283.54}}],Fl={"product-design":{id:`product-design`,name:`Product Design`,key:`PD`,initial:`P`,theme:`accent`,projects:[`Lumen app`,`Design system`]},development:{id:`development`,name:`Development`,key:`DEV`,initial:`D`,theme:`purple`,projects:[`Lumen app`,`Client portal`]},marketing:{id:`marketing`,name:`Marketing`,key:`MKT`,initial:`M`,theme:`orange`,projects:[`Studio website`]}},Il=Object.values(Fl),Ll=[`To do`,`In progress`,`In review`,`Done`],Rl={"To do":`neutral`,"In progress":`blue`,"In review":`yellow`,Done:`green`},zl={"To do":`to-do`,"In progress":`in-progress`,"In review":`in-review`,Done:`done`},Bl={"To do":0,"In progress":25,"In review":50,Done:100},Vl=[`Urgent`,`High`,`Medium`,`Low`],Hl={Urgent:{icon:`icon-flag-03-solid`,tone:`negative-light`,theme:`red`},High:{icon:`icon-flag-03-solid`,tone:`negative-light`,theme:`red`},Medium:{icon:`icon-flag-03-solid`,tone:`warning-light`,theme:`yellow`},Low:{icon:`icon-flag-03-solid`,tone:`light`,theme:`neutral`}},Ul={"UI design":`orange`,"UX research":`violet`,"Design system":`cyan`,Motion:`plum`,Frontend:`blue`,Backend:`indigo`,Bug:`red`,Content:`pink`},Wl=[{id:`PD-145`,title:`Icon set for spending categories`,space:`product-design`,project:`Lumen app`,status:`To do`,priority:`Low`,assignees:[`em`],reporter:`alex`,due:`2026-10-16`,labels:[`UI design`],description:`Twelve category icons in the Lumen style, line and solid.`,updated:`2026-09-29T11:05`},{id:`PD-144`,title:`Interview five small-business owners`,space:`product-design`,project:`Lumen app`,status:`In progress`,priority:`Medium`,assignees:[`chi`],reporter:`alex`,start:`2026-09-24`,due:`2026-10-07`,labels:[`UX research`],description:`Learn how owners split personal and business spending before we design budgets.`,updated:`2026-09-28T16:20`},{id:`PD-143`,title:`Usability test the new onboarding`,space:`product-design`,project:`Lumen app`,status:`To do`,priority:`Medium`,assignees:[`chi`],reporter:`alex`,start:`2026-10-05`,due:`2026-10-09`,labels:[`UX research`],description:`Five moderated sessions on the prototype, with a summary of the top issues.`,updated:`2026-09-25T10:40`},{id:`PD-142`,title:`Redesign the Lumen onboarding flow`,space:`product-design`,project:`Lumen app`,status:`In progress`,priority:`High`,assignees:[`alex`,`bao`],reporter:`hana`,start:`2026-09-21`,due:`2026-10-02`,labels:[`UI design`],description:`Cut sign-up from seven steps to four and verify identity later.`,updated:`2026-09-30T08:05`},{id:`PD-140`,title:`Card transfer confirmation screens`,space:`product-design`,project:`Lumen app`,status:`In review`,priority:`High`,assignees:[`bao`],reporter:`hana`,start:`2026-09-17`,due:`2026-10-01`,labels:[`UI design`],description:`Success, pending and failed states for card-to-card transfers.`,updated:`2026-09-29T17:55`},{id:`PD-138`,title:`Audit tables for dark mode`,space:`product-design`,project:`Design system`,status:`In review`,priority:`Urgent`,assignees:[`lena`,`alex`],reporter:`alex`,start:`2026-09-22`,due:`2026-09-30`,labels:[`Design system`],description:`Check every table cell and state against the dark colour tokens.`,updated:`2026-09-30T10:32`},{id:`PD-136`,title:`Loading and success animations`,space:`product-design`,project:`Lumen app`,status:`In progress`,priority:`Medium`,assignees:[`minh-anh`],reporter:`bao`,start:`2026-09-14`,due:`2026-09-28`,labels:[`Motion`],description:`Lottie files for loading, success and error, under 30 KB each.`,updated:`2026-09-25T15:10`},{id:`PD-139`,title:`Document button usage guidelines`,space:`product-design`,project:`Design system`,status:`Done`,priority:`Low`,assignees:[`em`],reporter:`alex`,due:`2026-09-25`,labels:[`Design system`,`Content`],description:`When to use each level, with do and don't examples.`,updated:`2026-09-24T14:00`},{id:`PD-133`,title:`Sync colour tokens with the Figma library`,space:`product-design`,project:`Design system`,status:`Done`,priority:`High`,assignees:[`lena`],reporter:`alex`,due:`2026-09-18`,labels:[`Design system`],description:`Export the variables and update the token package.`,updated:`2026-09-17T18:30`},{id:`DEV-316`,title:`Rate limit the public API`,space:`development`,project:`Lumen app`,status:`To do`,priority:`High`,assignees:[`james`],reporter:`gia`,due:`2026-10-21`,labels:[`Backend`],description:`100 requests a minute per key, with clear 429 responses.`,updated:`2026-09-23T09:45`},{id:`DEV-314`,title:`Ship dark mode tokens to the web app`,space:`development`,project:`Client portal`,status:`To do`,priority:`Medium`,assignees:[`duy`],reporter:`gia`,due:`2026-10-14`,labels:[`Frontend`,`Design system`],description:`Swap hard-coded colours for the new tokens and test both themes.`,updated:`2026-09-22T11:30`},{id:`DEV-311`,title:`Fix the date picker focus trap in Safari`,space:`development`,project:`Client portal`,status:`In progress`,priority:`Urgent`,assignees:[`duy`],reporter:`chi`,start:`2026-09-29`,due:`2026-10-01`,labels:[`Bug`,`Frontend`],description:`Tab leaves the open calendar in Safari 18; keep focus inside until it closes.`,updated:`2026-09-30T09:50`},{id:`DEV-308`,title:`Build the onboarding API endpoints`,space:`development`,project:`Lumen app`,status:`In review`,priority:`High`,assignees:[`james`],reporter:`gia`,start:`2026-09-15`,due:`2026-10-02`,labels:[`Backend`],description:`Create, resume and finish sign-up, with identity checks queued.`,updated:`2026-09-29T19:10`},{id:`DEV-305`,title:`Upgrade the client portal to React 19`,space:`development`,project:`Client portal`,status:`Done`,priority:`Medium`,assignees:[`duy`,`gia`],reporter:`gia`,due:`2026-09-24`,labels:[`Frontend`],description:`Move to React 19 and remove the deprecated lifecycle code.`,updated:`2026-09-24T17:25`},{id:`MKT-61`,title:`Shoot team photos in the Hanoi studio`,space:`marketing`,project:`Studio website`,status:`To do`,priority:`Low`,assignees:[`em`,`linh`],reporter:`priya`,due:`2026-10-23`,labels:[`Content`],description:`Portraits and candid shots for the careers page.`,updated:`2026-09-21T10:15`},{id:`MKT-58`,title:`Write the Lumen case study`,space:`marketing`,project:`Studio website`,status:`In progress`,priority:`Medium`,assignees:[`priya`,`alex`],reporter:`priya`,start:`2026-09-21`,due:`2026-10-09`,labels:[`Content`],description:`The problem, our process and the launch results, in 1,200 words.`,updated:`2026-09-29T13:40`},{id:`MKT-55`,title:`Refresh the careers page`,space:`marketing`,project:`Studio website`,status:`In review`,priority:`Medium`,assignees:[`bao`,`priya`],reporter:`priya`,start:`2026-09-14`,due:`2026-10-05`,labels:[`UI design`,`Content`],description:`New layout, open roles from the ATS and the team photos.`,updated:`2026-09-28T12:00`},{id:`MKT-52`,title:`Publish the Q3 newsletter`,space:`marketing`,project:`Studio website`,status:`Done`,priority:`Low`,assignees:[`daniel`],reporter:`priya`,due:`2026-09-29`,labels:[`Content`],description:`Studio news, the Lumen launch and three open roles.`,updated:`2026-09-29T09:00`}],Gl=e=>wl.find(t=>t.id===e),Kl=e=>Ml.find(t=>t.id===e),ql=e=>`${vl[e.kind].name} · ${Zc(e.start,e.end)}`,Jl=fl.find(e=>e.id===`vietnam-2026-11-24`),Yl=[{id:`inbox-5`,title:`Lena Fischer moved PD-138`,caption:`In review · Audit tables for dark mode`,at:`2026-09-30T10:32`,person:`lena`,unread:!0,target:{module:`workbench`,page:`tasks`}},{id:`inbox-4`,title:`Bao Nguyen requested ${nl(Gl(`leave-14`).days)} off`,caption:ql(Gl(`leave-14`)),at:Gl(`leave-14`).submitted,person:`bao`,unread:!0,target:{module:`time-off`,page:`approvals`}},{id:`inbox-3`,title:`Chi Tran submitted an expense`,caption:`${Kl(`EXP-1051`).title} · ${Q(Kl(`EXP-1051`).amount)}`,at:Kl(`EXP-1051`).submitted,person:`chi`,unread:!0,target:{module:`expenses`,page:`approvals`}},{id:`inbox-2`,title:`Public holiday on ${Z(Jl.start,{year:!1})}`,caption:`${Jl.name} · Both studios closed`,at:`2026-09-28T08:00`,icon:`icon-calendar-heart-line`,theme:`red`,unread:!1,target:{module:`time-off`,page:`public-holiday`}},{id:`inbox-1`,title:`Figma seats claim approved`,caption:`${Kl(`EXP-1046`).id} · ${Q(Kl(`EXP-1046`).amount)}`,at:Kl(`EXP-1046`).decided,icon:`icon-check-circle-line`,theme:`green`,unread:!1,target:{module:`expenses`,page:`my-expenses`}}],Xl=(e,t,n=`${t}s`)=>`${e} ${e===1?t:n}`;function Zl(e){let t=ll,n=El.find(e=>e.kind===`annual`),r=wl.filter(e=>e.approver===t.id&&e.status===`Pending`),i=Ml.filter(e=>e.approver===t.id&&e.status===`Submitted`),a=Ml.filter(e=>e.person===t.id&&e.status===`Submitted`),o=Nl.find(e=>e.team===t.team&&e.quarter===`Q3 2026`),s=Dl().map(e=>sl[e.person].name),c=gl(t.country),l=Wl.filter(e=>e.assignees.includes(t.id)&&e.status!==`Done`).sort((e,t)=>e.due.localeCompare(t.due));return/approv|review|wait/i.test(e)?`${Xl(r.length,`leave request`)} and ${Xl(i.length,`expense claim`)} are waiting for you.`:/leave|time off|day off|balance|holiday/i.test(e)?[`You have ${nl(n.available)} of annual leave left this year, and ${nl(n.pending)} waiting for approval.`,c?`The next public holiday is ${c.name}, ${Z(c.start,{weekday:!0})}.`:``].join(` `).trim():/expense|claim|spend|budget/i.test(e)?`${il[t.team].name} has spent ${Q(o.spent)} of its ${Q(o.budget,{cents:!1})} Q3 budget. ${Xl(a.length,`of your claims is`,`of your claims are`)} waiting for approval.`:/task|due|work/i.test(e)&&l.length?`You have ${Xl(l.length,`open task`)}. The next one due is ${l[0].id}, “${l[0].title}”, ${Yc(l[0].due)===0?`today`:`on ${Z(l[0].due,{year:!1})}`}.`:`${s.length?`${s.join(` and `)} ${s.length===1?`is`:`are`} off today, and`:`Everyone is in today, and`} ${Xl(r.length+i.length,`request is`,`requests are`)} waiting for your approval.`}var Ql=[{items:[{id:`home`,label:`Home`,icon:`icon-home-03-line`},{id:`profile`,label:`My profile`,icon:`icon-user-square-line`}]},{label:`Modules`,items:[{id:`people`,label:`People`,icon:`icon-users-line`},{id:`documents`,label:`Documents`,icon:`icon-file-doc-line`},{id:`files`,label:`Files`,icon:`icon-folder-line`},{id:`expenses`,label:`Expenses`,icon:`icon-coin-02-line`},{id:`time-off`,label:`Time off`,icon:`icon-calendar-heart-line`},{id:`workbench`,label:`Workbench`,icon:`icon-dataflow-03-line`}]}],$l=wl.filter(e=>e.approver===ll.id&&e.status===`Pending`).length,eu=Ml.filter(e=>e.approver===ll.id&&e.status===`Submitted`).length,tu=e=>({id:`space-${e.id}`,label:e.name,icon:(0,Y.jsx)(L,{size:`xsmall`,theme:e.theme,background:`solid`,alt:``,children:e.initial})}),nu={"time-off":{title:`Time off`,sections:[{items:[{id:`my-leaves`,label:`My leaves`,icon:`icon-send-01-line`},{id:`approvals`,label:`Approvals`,icon:`icon-check-done-line`,counter:$l||void 0},{id:`calendar`,label:`Calendar`,icon:`icon-calendar-line`},{id:`workflow`,label:`Workflow`,icon:`icon-dataflow-03-line`},{id:`configurations`,label:`Configurations`,icon:`icon-settings-03-line`,children:[{id:`leave-types`,label:`Leave types`,theme:`neutral`},{id:`public-holiday`,label:`Public holidays`,theme:`neutral`}]}]}]},expenses:{title:`Expenses`,sections:[{items:[{id:`overviews`,label:`Overview`,icon:`icon-pie-chart-03-line`},{id:`my-expenses`,label:`My expenses`,icon:`icon-coin-02-line`},{id:`approvals`,label:`Approvals`,icon:`icon-check-done-line`,counter:eu||void 0},{id:`my-budget`,label:`My budget`,icon:`icon-coins-stacked-02-line`},{id:`workflow`,label:`Workflow`,icon:`icon-dataflow-03-line`},{id:`configurations`,label:`Configurations`,icon:`icon-settings-03-line`,dropdown:!0}]}]},workbench:{title:`Workbench`,sections:[{items:[{id:`overviews`,label:`Overview`,icon:`icon-pie-chart-03-line`},{id:`tasks`,label:`Tasks`,icon:`icon-check-square-broken-line`},{id:`workflow`,label:`Workflow`,icon:`icon-dataflow-03-line`},{id:`configurations`,label:`Configurations`,icon:`icon-settings-03-line`,dropdown:!0}]},{label:`Spaces`,items:Il.map(tu)}]}};function ru(e,t){if(e===`home`)return[];let{title:n,sections:r}=nu[e],i=r.flatMap(e=>e.items.flatMap(e=>[e,...e.children??[]])).find(e=>e.id===t&&!e.children?.length);return[{id:e,label:n},...i?[{id:i.id,label:i.label}]:[]]}var iu=(0,J.createContext)(null),au={"icon-home-03-line":`icon-home-03-solid`,"icon-user-square-line":`icon-user-square-solid`,"icon-users-line":`icon-users-solid`,"icon-file-doc-line":`icon-file-doc-solid`,"icon-send-01-line":`icon-send-01-solid`,"icon-check-done-line":`icon-check-done-solid`,"icon-calendar-line":`icon-calendar-solid`,"icon-dataflow-03-line":`icon-dataflow-03-solid`,"icon-pie-chart-03-line":`icon-pie-chart-03-solid`,"icon-coin-02-line":`icon-coin-02-solid`,"icon-coins-stacked-02-line":`icon-coins-stacked-02-solid`,"icon-check-square-broken-line":`icon-check-square-solid`,"icon-settings-03-line":`icon-settings-03-solid`},ou=4;function su(e,t){let n=e.filter(e=>!e.children?.length&&!e.dropdown).slice(0,ou);return{items:[...n.map(e=>({id:e.id,label:e.label,icon:e.icon,selectedIcon:au[e.icon],dot:!!e.counter})),{id:`more`,label:`More`,icon:`icon-dots-horizontal-line`}],value:n.some(e=>e.id===t)?t:`more`}}var cu=e=>e.flatMap(e=>e.type===`group`?cu(e.items):e.type===`separator`?[]:[e]);function lu({description:e,meta:t}){return Ne()?.layout!==`mobile`||!e&&!t?null:(0,Y.jsxs)(M,{gap:`sm`,align:`start`,children:[e?(0,Y.jsx)(j,{tone:`base`,children:e}):null,t]})}function uu({module:e,page:t,crumbs:n,onNavigate:i,pageHeader:o,sidePanel:c,approvals:u,children:d}){let{toast:m}=re(),g=(0,J.useContext)(iu)??i,[v,ee]=(0,J.useState)(null),[te,y]=(0,J.useState)(!1),[b,w]=(0,J.useState)(null),T=e=>{ee(null),y(!1),g?.(e)},E=e=>m({title:`${e} isn't part of this demo`}),D=(0,Y.jsx)(Oe,{id:`apps`,label:`Apps`,icon:`icon-shop-store-line`}),[O,ae]=(0,J.useState)(()=>Yl.filter(e=>e.unread).map(e=>e.id)),[oe,A]=(0,J.useState)([]),se=e=>{e===`inbox`&&v!==`inbox`&&(A(O),ae([])),ee(t=>t===e?null:e)},[ce,N]=(0,J.useState)([]),[ue,P]=(0,J.useState)(!1),F=de({initialValues:{name:``},validate:e=>({name:e.name.trim()?void 0:`Enter a space name, like Research`}),onSubmit:(e,{reset:t})=>{let n=e.name.trim();N(e=>[...e,tu({id:`new-${Date.now()}`,name:n,initial:n.charAt(0).toUpperCase(),theme:`teal`})]),P(!1),t(),m({title:`Space created`,children:n})}}),[fe,me]=(0,J.useState)(()=>[{id:0,side:`ai`,text:`Hi ${ll.name.split(` `)[0]}. ${Zl(``)}`}]),[R,z]=(0,J.useState)(null),B=()=>{let e=document.createElement(`input`);e.type=`file`,e.accept=`image/jpeg,image/png,application/pdf`,e.onchange=()=>{let t=e.files?.[0];t&&z(t.name)},e.click()},H=(0,J.useRef)(null),[ve,ye]=(0,J.useState)({key:0,text:``});(0,J.useEffect)(()=>{let e=ve.key?H.current?.querySelector(`textarea`):null;e?.focus(),e?.setSelectionRange(e.value.length,e.value.length)},[ve.key]);let be=e=>{let t=R??void 0;z(null),me(n=>[...n,{id:n.length,side:`you`,text:e,file:t},{id:n.length+1,side:`ai`,text:t?`I have ${t}. I can file it as an expense claim, or add it to a sick leave request as a doctor's note.`:Zl(e)}])},xe=e===`home`?null:nu[e],Se=[{id:`home`,label:`Home`},...n?n.map((e,t)=>({id:`crumb-${t}`,label:e})):ru(e,t)],U=El.find(e=>e.kind===`annual`),W=[{type:`group`,label:`Time off`,items:[{id:`leave-types`,label:`Leave types`,icon:`icon-calendar-heart-line`,onSelect:()=>T({module:`time-off`,page:`leave-types`})},{id:`public-holiday`,label:`Public holidays`,icon:`icon-calendar-line`,onSelect:()=>T({module:`time-off`,page:`public-holiday`})}]},{type:`group`,label:`Expenses`,items:[{id:`expense-configurations`,label:`Expense policies`,icon:`icon-coin-02-line`,onSelect:()=>T({module:`expenses`,page:`configurations`})}]}],we=[{id:`profile`,label:`My profile`,icon:`icon-user-square-line`,onSelect:()=>ee(`profile`)},{type:`separator`},{id:`sign-out`,label:`Sign out`,icon:`icon-log-out-01-line`,onSelect:()=>E(`Signing out`)}],Te=(0,Y.jsx)(L,{size:`small`,shape:`square`,theme:`photo`,src:rl.logo,alt:rl.name}),Ee=(0,Y.jsxs)(M,{direction:`row`,gap:`xs`,align:`center`,style:{width:`100%`},children:[(0,Y.jsx)(L,{size:`small`,shape:`square`,theme:`photo`,src:rl.logo,alt:``}),(0,Y.jsxs)(M,{gap:`none`,style:{minWidth:0,flex:1},children:[(0,Y.jsx)(j,{as:`span`,textStyle:`Body/Base/Bold`,truncate:!0,children:rl.name}),(0,Y.jsx)(j,{as:`span`,textStyle:`Caption/Regular`,tone:`light`,truncate:!0,children:rl.email})]})]}),G=(0,Y.jsx)(l,{appearance:`main`,level:`tertiary`,size:`sm`,"aria-label":`Back to Home`,icon:(0,Y.jsx)(Re,{name:`icon-chevron-left-line-medium`}),onClick:()=>T({module:`home`})}),De=xe?xe.sections.map(e=>e.label===`Spaces`?{...e,items:[...e.items,...ce],action:(0,Y.jsx)(l,{appearance:`flat`,level:`primary`,size:`sm`,"aria-label":`New space`,icon:`icon-plus-line`,onClick:()=>{y(!1),F.reset(),P(!0)}})}:u===void 0?e:{...e,items:e.items.map(e=>e.id===`approvals`?{...e,counter:u||void 0}:e)}):Ql,K=xe?(0,Y.jsx)(Le,{"aria-label":`${xe.title} navigation`,brand:Ee,logoCollapsed:Te,search:(0,Y.jsxs)(M,{gap:`md`,paddingX:`sm`,paddingY:`2xs`,children:[G,(0,Y.jsx)(V,{level:2,textStyle:`Heading/4`,children:xe.title})]}),searchCollapsed:G,sections:De,selectedId:t,onItemClick:t=>t.id===`apps`?E(t.label):T({module:e,page:t.id}),footer:D}):(0,Y.jsx)(Le,{"aria-label":`Modules`,collapsed:!0,brand:Ee,logoCollapsed:Te,sections:Ql,selectedId:v===`profile`?`profile`:`home`,onItemClick:e=>{e.id===`time-off`||e.id===`expenses`||e.id===`workbench`?T({module:e.id}):e.id===`profile`?se(`profile`):e.id===`home`?ee(null):E(e.label)},footer:D}),ke=e=>{e||ee(null)},Ae={inbox:(0,Y.jsx)(Ce,{type:`standard`,title:`Inbox`,open:!0,onOpenChange:ke,children:(0,Y.jsx)(ge,{paddingY:`sm`,children:(0,Y.jsx)(q,{"aria-label":`Notifications`,children:Yl.map(e=>(0,Y.jsx)(s,{title:e.title,caption:(0,Y.jsxs)(Y.Fragment,{children:[e.caption,(0,Y.jsx)(`br`,{}),Qc(e.at)]}),leading:e.person?(0,Y.jsx)(L,{size:`md`,background:`subtle`,...ul(sl[e.person]),alt:``}):(0,Y.jsx)(_e,{icon:e.icon,theme:e.theme,background:`subtle`,size:`md`}),trailing:oe.includes(e.id)?(0,Y.jsx)(Ve,{size:`sm`,theme:`accent`,background:`subtle`,children:`New`}):void 0,onClick:()=>T(e.target)},e.id))})})}),profile:(0,Y.jsx)(Ce,{type:`standard`,title:ll.name,description:`${ll.role} · ${il[ll.team].name}`,open:!0,onOpenChange:ke,children:(0,Y.jsxs)(M,{gap:`lg`,children:[(0,Y.jsx)(L,{size:`xl`,...ul(ll),alt:``}),(0,Y.jsx)(Je,{divider:!0,items:[{id:`email`,term:`Email`,description:ll.email},{id:`office`,term:`Office`,description:ll.city},{id:`manager`,term:`Manager`,description:ll.manager?sl[ll.manager].name:`None`},{id:`joined`,term:`Joined`,description:Z(ll.joined)},{id:`leave`,term:`Annual leave left`,description:U?nl(U.available):`None`}]})]})}),assistant:(0,Y.jsx)(Ce,{type:`standard`,title:`Zen AI`,open:!0,onOpenChange:ke,children:(0,Y.jsxs)(M,{gap:`lg`,children:[(0,Y.jsx)(_,{"aria-label":`Conversation with Zen AI`,children:fe.map(e=>(0,Y.jsx)(r,{side:e.side,children:e.file?(0,Y.jsxs)(M,{gap:`xs`,align:`end`,children:[(0,Y.jsxs)(M,{direction:`row`,gap:`2xs`,align:`center`,children:[(0,Y.jsx)(ne,{format:$e(e.file)}),(0,Y.jsx)(j,{as:`span`,textStyle:`Body/Base/Medium`,children:e.file})]}),(0,Y.jsx)(j,{as:`span`,children:e.text})]}):e.text},e.id))}),R?(0,Y.jsx)(M,{direction:`row`,gap:`2xs`,children:(0,Y.jsx)(he,{leading:(0,Y.jsx)(ne,{format:$e(R)}),remove:!0,onRemove:()=>z(null),children:R})}):null,(0,Y.jsx)(ge,{ref:H,children:(0,Y.jsx)(pe,{defaultValue:ve.text,placeholder:`Ask Zen AI`,onSubmit:be,onAttach:B,onVoice:()=>ye(e=>({key:e.key+1,text:`How many days of leave do I have left?`}))},ve.key)})]})})},je={account:[...cu(we).filter(e=>e.id!==`sign-out`),...cu(W),{id:`plan`,label:`Plan`,icon:`icon-package-line`,onSelect:()=>E(`Plans and billing`)},...cu(we).filter(e=>e.id===`sign-out`)],more:(o?.secondary??[]).map(e=>({id:e.id,label:e.label,icon:e.icon,onSelect:e.onClick}))},Ne=e=>je[e].map(e=>({id:e.id,label:e.label,icon:e.icon,trailing:e.id===`plan`?(0,Y.jsx)(Ve,{size:`sm`,theme:`neutral`,background:`subtle`,leadingIcon:!1,children:rl.plan}):void 0})),Pe=e=>t=>je[e].find(e=>e.id===t.id)?.onSelect?.(),Fe=e=>{e||w(null)},Ie=su(xe?De[0].items:De.flatMap(e=>e.items),xe?t??``:v===`profile`?`profile`:`home`),ze=o?.title,Be=[...o?.primary?[{icon:`icon-plus-line`,label:o.primary.label,onClick:o.primary.onClick}]:[],{icon:`ic-inbox-01-line`,label:O.length?`Inbox, ${O.length} new`:`Inbox`,dot:O.length>0,onClick:()=>se(`inbox`)},...o?.secondary?.length?[{icon:`icon-dots-horizontal-line`,label:`More actions`,onClick:()=>w(`more`)}]:[]];return(0,Y.jsxs)(C,{sidebar:K,navOpen:te,onNavOpenChange:y,header:(0,Y.jsx)(a,{leading:(0,Y.jsx)(h,{master:!1,items:Se,onNavigate:(t,n)=>{n.preventDefault(),t.id===`home`||e===`home`?T({module:`home`}):T({module:e})}}),actions:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(Ve,{size:`md`,theme:`neutral`,background:`subtle`,leading:`icon-package-solid`,children:rl.plan}),(0,Y.jsx)(S,{align:`end`,trigger:(0,Y.jsx)(Ze,{icon:`icon-settings-01-line`,"aria-label":`Settings`}),items:W}),(0,Y.jsx)(Ze,{icon:`ic-inbox-01-line`,"aria-label":`Inbox`,count:O.length,"aria-expanded":v===`inbox`,onClick:()=>se(`inbox`)}),(0,Y.jsx)(S,{align:`end`,trigger:(0,Y.jsx)(le,{name:ll.name,src:ll.photo}),items:we})]}),main:o?(0,Y.jsx)(I,{title:o.title,description:o.description,meta:o.meta,actions:o.primary||o.secondary?.length?(0,Y.jsxs)(Y.Fragment,{children:[o.secondary?.map(e=>(0,Y.jsx)(f,{level:`tertiary`,startIcon:e.icon,onClick:e.onClick,children:e.label},e.id)),o.primary?(0,Y.jsx)(f,{ref:o.primary.ref,level:`primary`,startIcon:`icon-plus-line`,onClick:o.primary.onClick,children:o.primary.label}):null]}):void 0}):void 0,sections:o?.tabs}),topNavigation:(0,Y.jsx)(k,{"aria-label":ze??`Home`,title:ze,largeTitle:ze,controlBar:o?.tabs,trailing:Be,leading:(0,Y.jsx)(le,{name:ll.name,src:ll.photo,"aria-haspopup":`dialog`,"aria-expanded":b===`account`,onClick:()=>w(`account`)})}),bottomNavigation:(0,Y.jsx)(x,{"aria-label":xe?`${xe.title} navigation`:`Modules`,showLabels:!0,items:Ie.items,value:Ie.value,onValueChange:t=>{t===`more`?y(!0):xe?T({module:e,page:t}):t===`profile`?se(`profile`):t===`home`?ee(null):E(Ie.items.find(e=>e.id===t)?.label??t)}}),sidePanel:v?Ae[v]:c,floatingActions:e===`home`?void 0:(0,Y.jsx)(l,{level:`accent`,icon:`icon-zen`,"aria-label":`Ask Zen AI`,"aria-expanded":v===`assistant`,onClick:()=>se(`assistant`)}),children:[(0,Y.jsx)(lu,{description:o?.description,meta:o?.meta}),d,(0,Y.jsx)(Me,{open:ue,onOpenChange:P,title:`New space`,onSubmit:F.handleSubmit,primaryAction:{label:`Create space`},secondaryAction:{label:`Cancel`},children:(0,Y.jsx)(p,{label:`Name`,placeholder:`Research`,autoComplete:`off`,...F.field(`name`)})}),(0,Y.jsx)(ie,{type:`action`,open:b===`account`,onOpenChange:Fe,title:ll.name,items:Ne(`account`),onSelect:Pe(`account`)}),o?.secondary?.length?(0,Y.jsx)(ie,{type:`action`,open:b===`more`,onOpenChange:Fe,title:`More actions`,items:Ne(`more`),onSelect:Pe(`more`)}):null]})}var du=ll,fu=sl[du.manager??du.id],pu=46,mu=(e,t)=>{let n=Kc(e);return n.setDate(n.getDate()+t),qc(n)},hu=mu(Vc,-((Kc(Vc).getDay()+6)%7)),gu={today:{label:`Today`,from:Vc,to:Vc},week:{label:`This week`,from:Vc,to:mu(hu,6)},next:{label:`Next week`,from:mu(hu,7),to:mu(hu,13)}},_u=(e,{from:t,to:n})=>e.filter(e=>e.status===`Approved`&&e.start<=n&&e.end>=t).sort((e,t)=>e.start.localeCompare(t.start)),vu=e=>Object.values(e.spend).reduce((e,t)=>e+t,0),[yu,bu]=Pl.slice(-2),xu=Math.round((vu(bu)/vu(yu)-1)*100),Su=Wl.filter(e=>e.assignees.includes(du.id)&&e.status!==`Done`).sort((e,t)=>e.due.localeCompare(t.due)),Cu=gl(du.country),wu=Cu?Z(Cu.start,{year:Cu.start.slice(0,4)!==Vc.slice(0,4)}):``,Tu=e=>/^(Just now|Yesterday|Tomorrow)/.test(e)?e.charAt(0).toLowerCase()+e.slice(1):e,Eu=e=>{let t=Yc(e);return t===0?`today`:t===1?`tomorrow`:`in ${W(t,`day`)}`},Du=(()=>{let e=Kc(Hc).getHours();return e<12?`Good morning`:e<18?`Good afternoon`:`Good evening`})(),Ou=(e,t)=>{let n=Vc.slice(0,4);return!e.startsWith(n)||!t.startsWith(n)?Zc(e,t):e===t?Z(e,{year:!1}):`${Z(e,{year:!1})} – ${Z(t,{year:!1})}`},ku=(e,t=!1)=>(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(j,{as:`span`,textStyle:`Body/Small/Regular`,tone:`strongest`,children:vl[e.kind].emoji}),` ${vl[e.kind].name} · ${Ou(e.start,e.end)}${t?` · ${nl(e.days)}`:``}`]}),Au=e=>(0,Y.jsx)(L,{size:`md`,background:`subtle`,...ul(sl[e]),alt:``}),ju={kind:`annual`,start:``,end:``,note:``},Mu=e=>{let t=/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(e.trim());if(!t)return null;let n=new Date(Number(t[3]),Number(t[1])-1,Number(t[2]));return n.getMonth()===Number(t[1])-1?qc(n):null};function Nu(){let{toast:e,dismiss:t}=re(),a=we()?.breakpoint===`mobile`,o=(0,J.useContext)(iu),[c,u]=(0,J.useState)(wl),[d,f]=(0,J.useState)(Ml),[p,m]=(0,J.useState)(`today`),[h,g]=(0,J.useState)(null),[ee,te]=(0,J.useState)(!1),y=t=>{if(t.module===`home`)return;let{title:n,sections:r}=nu[t.module],i=r.flatMap(e=>e.items.flatMap(e=>[e,...e.children??[]]));e({title:`${i.find(e=>e.id===t.page)?.label??n} isn't part of this demo`})},b=e=>{g(null),(o??y)(e)},x=c.filter(e=>e.approver===du.id&&e.status===`Pending`),S=d.filter(e=>e.approver===du.id&&e.status===`Submitted`),C=x.length+S.length,w=c.filter(e=>e.status===`Pending`),T=d.filter(e=>e.status===`Submitted`),ie=Dl(Vc,c),O=Dl(mu(Vc,-1),c),k=_u(c,gu[p]),A=Tl(c),se=A.find(e=>e.kind===`annual`),ce=c.filter(e=>e.person===du.id&&e.status===`Pending`),le=d.filter(e=>e.person===du.id&&e.status===`Submitted`).length,ue=d.filter(e=>e.person===du.id&&e.status===`Draft`).length,P=(0,J.useRef)(null),I=[...x,...S].map(e=>e.id),fe=e=>{let t=I.indexOf(e);requestAnimationFrame(()=>{let e=P.current?.querySelectorAll(`li > button`);(e?.length?e[Math.min(t,e.length-1)]:P.current?.querySelector(`button`))?.focus()})},L=(n,r)=>{u(e=>e.map(e=>e.id===n.id?{...e,status:r,decided:Hc}:e)),g(e=>e?.id===n.id?null:e),fe(n.id);let i=e({title:`Leave request ${r.toLowerCase()}`,children:`${sl[n.person].name} · ${Zc(n.start,n.end)}`,action:{label:`Undo`,onClick:()=>{u(e=>e.map(e=>e.id===n.id?n:e)),t(i)}}})},me=(n,r)=>{f(e=>e.map(e=>e.id===n.id?{...e,status:r,decided:Hc}:e)),g(e=>e?.id===n.id?null:e),fe(n.id);let i=e({title:`Expense claim ${r.toLowerCase()}`,children:`${sl[n.person].name} · ${n.title} · ${Q(n.amount)}`,action:{label:`Undo`,onClick:()=>{f(e=>e.map(e=>e.id===n.id?n:e)),t(i)}}})},[R,z]=(0,J.useState)([]),[B,ve]=(0,J.useState)(!1),ye=(0,J.useRef)(void 0);(0,J.useEffect)(()=>()=>window.clearTimeout(ye.current),[]);let[xe,Se]=(0,J.useState)(null),U=()=>{let e=document.createElement(`input`);e.type=`file`,e.accept=`image/jpeg,image/png,application/pdf`,e.onchange=()=>{let t=e.files?.[0];t&&Se(t.name)},e.click()},Te=(0,J.useRef)(null),[Ee,De]=(0,J.useState)({key:0,text:``});(0,J.useEffect)(()=>{let e=Ee.key?Te.current?.querySelector(`textarea`):null;e?.focus(),e?.setSelectionRange(e.value.length,e.value.length)},[Ee.key]);let K=e=>e.map(e=>sl[e.person].name).join(` and `),Oe=(e,t)=>{if(t)return`I have ${t}. I can file it as an expense claim, or add it to a sick leave request as a doctor's note.`;let n=C?`${W(C,`request`)} ${C===1?`is`:`are`} waiting for your approval`:`nothing is waiting for your approval`;if(/approv|review|wait/i.test(e))return C?`${W(x.length,`leave request`)} and ${W(S.length,`expense claim`)} are waiting for you, the oldest from ${sl[[...x,...S].sort((e,t)=>(e.submitted??``).localeCompare(t.submitted??``))[0].person].name}.`:`Nothing is waiting for your approval.`;if(/balance|leave|time off|holiday/i.test(e)){let e=se.pending?`, and ${nl(se.pending)} waiting for approval`:``;return`You have ${nl(se.available)} of annual leave left this year${e}.${Cu?` The next public holiday is ${Cu.name}, ${Z(Cu.start,{weekday:!0})}.`:``}`}if(/summar|today|my day/i.test(e)){let e=ie.length?`${K(ie)} ${ie.length===1?`is`:`are`} off today`:`Everyone is in today`,t=Su.find(e=>Yc(e.due)===0);return`${e}, and ${n}.${t?` ${t.id}, “${t.title}”, is due today.`:``}`}return Zl(e)},Ae=e=>{let t=xe??void 0;Se(null),z(n=>[...n,{id:n.length,side:`you`,text:e,file:t}]),ve(!0),window.clearTimeout(ye.current),ye.current=window.setTimeout(()=>{z(n=>[...n,{id:n.length,side:`ai`,text:Oe(e,t)}]),ve(!1)},900)},je=()=>{window.clearTimeout(ye.current),ve(!1)},Ne=de({initialValues:ju,validate:e=>{let t=Mu(e.start),n=Mu(e.end),r=t&&n&&n>=t?Cl(du.id,t,n):0,i=A.find(t=>t.kind===e.kind),a=i?i.available-i.pending:0;return{start:t?t<`2026-09-30`?`Pick today or a later day`:void 0:`Enter the first day, like 10/26/2026`,end:n?t&&n<t?`The last day can't be before the first day`:t&&!r?`Pick at least one working day`:r>a?`Only ${nl(Math.max(a,0))} left after your pending requests`:void 0:`Enter the last day, like 10/28/2026`}},onSubmit:(n,{reset:r})=>{let i=Mu(n.start),a=Mu(n.end),o=vl[n.kind],s={id:`leave-${Date.now()}`,person:du.id,kind:o.id,start:i,end:a,days:Cl(du.id,i,a),status:`Pending`,submitted:Hc,approver:fu.id,note:n.note.trim()||void 0};u(e=>[s,...e]),te(!1),r();let c=e({title:`Leave request sent`,children:`${nl(s.days)} of ${o.name.toLowerCase()} · ${Zc(i,a)}`,action:{label:`View`,onClick:()=>{t(c),b({module:`time-off`,page:`my-leaves`})}}})}}),Pe=Mu(Ne.values.start),Fe=Mu(Ne.values.end),Ie=Pe&&Fe&&Fe>=Pe?Cl(du.id,Pe,Fe):0,Le=[{label:`Request time off`,icon:`icon-calendar-plus-line`,onClick:()=>{Ne.reset(),te(!0)}},{label:`Summarise my day`,icon:`icon-stars-01-line`,onClick:()=>Ae(`Summarise my day`)},{label:`Check my leave balance`,icon:`icon-calendar-check-line`,onClick:()=>Ae(`How much leave do I have left?`)},{label:`Open my tasks`,icon:`icon-check-square-broken-line`,onClick:()=>b({module:`workbench`,page:`tasks`})}],Re=ie.length-O.length,ze=[{id:`headcount`,label:`Headcount`,value:`${rl.headcount}`,trend:{direction:`positive`,label:`${rl.headcount-pu}`,subLabel:`vs. last quarter`}},{id:`on-leave`,label:`On leave today`,value:`${ie.length}`,trend:{direction:`normal`,label:Re?`${Re>0?`+`:`−`}${Math.abs(Re)}`:`0`,subLabel:`vs. yesterday`}},{id:`open`,label:`Open requests`,value:`${w.length+T.length}`,trend:{direction:`normal`,label:String(C),subLabel:`waiting for you`}},{id:`spend`,label:`Spend this month`,value:Q(vu(bu),{compact:!0}),trend:{direction:`normal`,label:`${xu>=0?`+`:`−`}${Math.abs(xu)}%`,subLabel:`vs. last month`}}],Be=e=>ze.find(t=>t.id===e),He=e=>(0,Y.jsx)(l,{size:`sm`,level:`tertiary`,icon:`icon-chevron-right-line`,"aria-label":`${e.label} breakdown`,onClick:()=>g({type:`metric`,id:e.id})}),We=(e,t)=>(0,Y.jsxs)(M,{direction:`row`,gap:`md`,justify:`between`,align:`start`,children:[(0,Y.jsxs)(M,{gap:`2xs`,children:[(0,Y.jsx)(V,{level:3,id:`home-${e.id}`,children:e.label}),(0,Y.jsxs)(M,{direction:`row`,gap:`xs`,align:`center`,wrap:!0,children:[(0,Y.jsx)(j,{as:`span`,textStyle:t,tabularNumbers:!0,children:e.value}),(0,Y.jsx)(G,{trend:e.trend.direction,subLabel:e.trend.subLabel,children:e.trend.label})]})]}),He(e)]}),Ge=e=>(0,Y.jsx)(Ue,{theme:`shadow`,as:`section`,"aria-labelledby":`home-${e.id}`,children:We(e,`Heading/1`)},e.id),Ke=[{module:`time-off`,icon:`icon-calendar-heart-solid`,theme:`violet`,caption:ce.length?`${nl(se.available)} left · ${W(ce.length,`request`)} pending`:`${nl(se.available)} of annual leave left`},{module:`expenses`,icon:`icon-coin-02-solid`,theme:`green`,caption:[le?`${W(le,`claim`)} submitted`:`No claims waiting`,ue?W(ue,`draft`):``].filter(Boolean).join(` · `)},{module:`workbench`,icon:`icon-dataflow-03-solid`,theme:`orange`,caption:`${W(Su.length,`open task`)}${Su[0]?` · ${Su[0].id} due ${Yc(Su[0].due)===0?`today`:Z(Su[0].due,{year:!1})}`:``}`}],qe=(e,t,n,r)=>(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(l,{appearance:`flat`,level:`primary`,size:`md`,icon:`icon-check-line`,"aria-label":`Approve ${e}'s request`,onClick:t}),(0,Y.jsx)(l,{appearance:`flat`,level:`primary`,size:`md`,icon:`icon-x-line`,"aria-label":`${r} ${e}'s request`,onClick:n})]}),Xe=(e,t,n)=>(0,Y.jsx)(s,{title:sl[e.person].name,caption:ku(e,!!n&&!a),leading:Au(e.person),trailing:t,onClick:n,selected:!!n&&h?.type===`leave`&&h.id===e.id},e.id),Ze=h?.type===`leave`?c.find(e=>e.id===h.id):void 0,Qe=h?.type===`claim`?d.find(e=>e.id===h.id):void 0,et=h?.type===`metric`?ze.find(e=>e.id===h.id):void 0,tt=e=>{e||g(null)},nt=e=>(0,Y.jsx)(q,{"aria-label":`Requested by`,children:(0,Y.jsx)(s,{title:sl[e].name,caption:`${sl[e].role} · ${il[sl[e].team].name}`,leading:Au(e)})}),rt;if(Ze){let e=vl[Ze.kind],t=Tl(c,Ze.person).find(e=>e.kind===Ze.kind),n=Ze.status===`Pending`;rt=(0,Y.jsx)(Ce,{type:`standard`,title:`Leave request`,description:`Sent ${Tu(Qc(Ze.submitted))}`,open:!0,onOpenChange:tt,primaryAction:n?{label:`Approve`,onClick:()=>L(Ze,`Approved`)}:void 0,secondaryAction:n?{label:`Decline`,onClick:()=>L(Ze,`Declined`)}:void 0,children:(0,Y.jsxs)(M,{gap:`lg`,children:[nt(Ze.person),(0,Y.jsx)(Je,{divider:!0,items:[{term:`Status`,description:(0,Y.jsx)(Ve,{theme:xl[Ze.status],background:`subtle`,children:Ze.status})},{term:`Leave type`,description:`${e.emoji} ${e.name}`},{term:`Dates`,description:Zc(Ze.start,Ze.end)},{term:`Working days`,description:nl(Ze.days)},...t?[{term:`${e.name} left`,description:nl(t.available)}]:[],...Ze.note?[{term:`Note`,description:Ze.note}]:[]]})]})})}else if(Qe){let e=Ol[Qe.category],t=Qe.status===`Submitted`;rt=(0,Y.jsx)(Ce,{type:`standard`,title:`Expense claim`,description:Qe.submitted?`${Qe.id} · Sent ${Tu(Qc(Qe.submitted))}`:Qe.id,open:!0,onOpenChange:tt,primaryAction:t?{label:`Approve`,onClick:()=>me(Qe,`Approved`)}:void 0,secondaryAction:t?{label:`Reject`,onClick:()=>me(Qe,`Rejected`)}:void 0,children:(0,Y.jsxs)(M,{gap:`lg`,children:[nt(Qe.person),(0,Y.jsx)(Je,{divider:!0,items:[{term:`Status`,description:(0,Y.jsx)(Ve,{theme:jl[Qe.status],background:`subtle`,children:Qe.status})},{term:`Amount`,description:Q(Qe.amount),emphasis:!0},{term:`Description`,description:Qe.title},{term:`Merchant`,description:Qe.merchant},{term:`Category`,description:e.name},{term:`Date`,description:Z(Qe.spent)},{term:`Receipt`,description:Qe.receipt??`Missing`},...Qe.note?[{term:`Note`,description:Qe.note}]:[]]})]})})}else if(et){let e=Object.entries(bu.spend).sort((e,t)=>t[1]-e[1]),t={headcount:(0,Y.jsx)(Je,{divider:!0,items:[...al.map(e=>({term:e.name,description:W(e.headcount,`person`,`people`)})),{term:`Studio`,description:W(rl.headcount,`person`,`people`),emphasis:!0}]}),"on-leave":ie.length?(0,Y.jsx)(q,{"aria-label":`On leave today`,children:ie.map(e=>Xe(e))}):(0,Y.jsx)(oe,{title:`No one is off today`,headingLevel:3,size:`sm`,icon:`icon-calendar-heart-line`,children:`Approved leave shows up here.`}),open:(0,Y.jsxs)(q,{"aria-label":`Open requests`,children:[w.map(e=>Xe(e,(0,Y.jsx)(Ve,{size:`sm`,theme:xl[e.status],background:`subtle`,children:e.status}))),T.map(e=>(0,Y.jsx)(s,{title:sl[e.person].name,caption:`${e.title} · ${Q(e.amount)}`,leading:Au(e.person),trailing:(0,Y.jsx)(Ve,{size:`sm`,theme:jl[e.status],background:`subtle`,children:e.status})},e.id))]}),spend:(0,Y.jsx)(Je,{divider:!0,items:[...e.map(([e,t])=>({term:Ol[e].name,description:Q(t)})),{term:`Total`,description:Q(vu(bu)),emphasis:!0}]})};rt=(0,Y.jsx)(Ce,{type:`standard`,size:`small`,title:et.label,description:`${et.value} · ${et.trend.label}`,open:!0,onOpenChange:tt,primaryAction:et.id===`spend`?{label:`Open expenses`,onClick:()=>b({module:`expenses`,page:`overviews`})}:void 0,children:t[et.id]})}return(0,Y.jsxs)(uu,{module:`home`,onNavigate:y,sidePanel:rt,children:[(0,Y.jsxs)(M,{gap:`xl`,children:[(0,Y.jsxs)(Ye,{headingLevel:1,greeting:`${Du}, ${du.name.split(` `)[0]}. How can I help?`,suggestions:Le,children:[R.length?(0,Y.jsxs)(_,{"aria-label":`Conversation with Zen AI`,children:[R.map(e=>(0,Y.jsx)(r,{side:e.side,children:e.file?(0,Y.jsxs)(M,{gap:`xs`,align:`end`,children:[(0,Y.jsxs)(M,{direction:`row`,gap:`2xs`,align:`center`,children:[(0,Y.jsx)(ne,{format:$e(e.file)}),(0,Y.jsx)(j,{as:`span`,textStyle:`Body/Base/Medium`,children:e.file})]}),(0,Y.jsx)(j,{as:`span`,children:e.text})]}):e.text},e.id)),B?(0,Y.jsx)(r,{side:`ai`,thinking:!0}):null]}):null,xe?(0,Y.jsx)(M,{direction:`row`,gap:`2xs`,children:(0,Y.jsx)(he,{leading:(0,Y.jsx)(ne,{format:$e(xe)}),remove:!0,onRemove:()=>Se(null),children:xe})}):null,(0,Y.jsx)(ge,{ref:Te,children:(0,Y.jsx)(pe,{defaultValue:Ee.text,fieldStyle:`surface`,placeholder:`Ask Zen AI`,busy:B,onStop:je,onSubmit:Ae,onAttach:U,onVoice:()=>De(e=>({key:e.key+1,text:`What's waiting for my approval?`}))},Ee.key)})]}),(0,Y.jsxs)(M,{as:`section`,gap:`md`,"aria-labelledby":`home-today`,children:[(0,Y.jsxs)(M,{direction:`row`,gap:`xs`,align:`baseline`,wrap:!0,children:[(0,Y.jsx)(V,{level:2,id:`home-today`,children:`Today`}),(0,Y.jsx)(j,{as:`span`,textStyle:`Body/Small/Regular`,tone:`light`,children:Z(Vc,{weekday:!0,year:!1})})]}),(0,Y.jsxs)(H,{columns:{mobile:1,tablet:1,desktop:`minmax(0, 2fr) minmax(360px, 1fr)`},gap:`md`,children:[(0,Y.jsxs)(N,{as:`section`,theme:`shadow`,"aria-labelledby":`home-waiting`,ref:P,header:(0,Y.jsxs)(M,{direction:`row`,gap:`xs`,align:`center`,children:[(0,Y.jsx)(V,{level:3,id:`home-waiting`,children:`Waiting for you`}),C?(0,Y.jsx)(be,{value:C}):null]}),children:[(0,Y.jsxs)(M,{gap:`lg`,children:[x.length?(0,Y.jsxs)(M,{gap:`xs`,children:[(0,Y.jsx)(V,{level:4,textStyle:`Body/Small/Bold`,tone:`light`,id:`home-waiting-leave`,children:`Leave requests`}),(0,Y.jsx)(q,{"aria-labelledby":`home-waiting-leave`,children:x.map(e=>Xe(e,qe(sl[e.person].name,()=>L(e,`Approved`),()=>L(e,`Declined`),`Decline`),()=>g({type:`leave`,id:e.id})))})]}):null,S.length?(0,Y.jsxs)(M,{gap:`xs`,children:[(0,Y.jsx)(V,{level:4,textStyle:`Body/Small/Bold`,tone:`light`,id:`home-waiting-claims`,children:`Expense claims`}),(0,Y.jsx)(q,{"aria-labelledby":`home-waiting-claims`,children:S.map(e=>(0,Y.jsx)(s,{title:sl[e.person].name,leading:Au(e.person),caption:a?`${Q(e.amount)} · ${Ol[e.category].name}`:`${e.title} · ${Q(e.amount)}`,trailing:qe(sl[e.person].name,()=>me(e,`Approved`),()=>me(e,`Rejected`),`Reject`),onClick:()=>g({type:`claim`,id:e.id}),selected:h?.type===`claim`&&h.id===e.id},e.id))})]}):null]}),C?null:(0,Y.jsx)(oe,{title:`No requests to review`,headingLevel:4,size:`sm`,icon:`icon-check-circle-line`,secondaryAction:{label:`Open approvals`,onClick:()=>b({module:`time-off`,page:`approvals`})},children:`Leave requests and expense claims from your team show up here.`})]}),(0,Y.jsxs)(M,{gap:`md`,children:[(0,Y.jsx)(N,{as:`section`,theme:`shadow`,"aria-labelledby":`home-out`,header:(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(V,{level:3,id:`home-out`,children:`Who's out`}),a?(0,Y.jsx)(M,{direction:`row`,gap:`xs`,wrap:!0,role:`group`,"aria-label":`Period`,children:Object.keys(gu).map(e=>(0,Y.jsx)(i,{variant:`normal`,size:`sm`,level:`primary`,selected:e===p,onClick:()=>m(e),children:gu[e].label},e))}):(0,Y.jsx)(ae,{"aria-label":`Period`,fullWidth:!0,value:p,onValueChange:e=>m(e),options:Object.keys(gu).map(e=>({id:e,label:gu[e].label}))})]}),children:k.length?(0,Y.jsx)(q,{"aria-label":`Out ${gu[p].label.toLowerCase()}`,children:k.map(e=>Xe(e))}):(0,Y.jsx)(oe,{title:`No one is off ${gu[p].label.toLowerCase()}`,headingLevel:4,size:`sm`,icon:`icon-calendar-heart-line`,secondaryAction:{label:`Open calendar`,onClick:()=>b({module:`time-off`,page:`calendar`})},children:`Approved leave shows up here.`})}),Cu?(0,Y.jsx)(H,{columns:1,height:`fill`,children:(0,Y.jsx)(Ue,{theme:`solid`,color:`neutral`,as:`section`,"aria-labelledby":`home-holiday`,children:(0,Y.jsxs)(M,{gap:`lg`,justify:`between`,height:`fill`,children:[(0,Y.jsxs)(M,{direction:`row`,gap:`sm`,justify:`between`,align:`center`,children:[(0,Y.jsx)(V,{level:3,id:`home-holiday`,children:`Next public holiday`}),(0,Y.jsx)(l,{size:`sm`,level:`tertiary`,icon:`icon-chevron-right-line`,"aria-label":`Open public holidays`,onClick:()=>b({module:`time-off`,page:`public-holiday`})})]}),(0,Y.jsxs)(M,{gap:`2xs`,children:[(0,Y.jsx)(j,{as:`span`,textStyle:`Heading/1`,children:wu}),(0,Y.jsx)(j,{textStyle:`Body/Small/Regular`,tone:`light`,children:`${Cu.name} · ${Eu(Cu.start)}`})]})]})})}):null]})]})]}),(0,Y.jsxs)(M,{as:`section`,gap:`md`,"aria-labelledby":`home-studio`,children:[(0,Y.jsx)(V,{level:2,id:`home-studio`,children:`Studio at a glance`}),(0,Y.jsxs)(H,{minColumnWidth:496,gap:`md`,children:[(0,Y.jsx)(Ue,{theme:`shadow`,as:`section`,"aria-labelledby":`home-spend`,children:(0,Y.jsxs)(M,{gap:`lg`,children:[We(Be(`spend`),`Display/1`),(0,Y.jsx)(D,{initialIndex:Pl.length-1,height:180,format:e=>Q(e,{compact:!0,cents:!1}),color:`var(--zen-color-background-neutral-subtle-default)`,activeColor:`var(--zen-color-background-support-brand-solid)`,"aria-label":`Studio spend per month, ${Pl[0].label} – ${Pl[Pl.length-1].label}`,data:Pl.map(e=>({label:e.label,value:vu(e)}))})]})}),(0,Y.jsxs)(H,{columns:`repeat(auto-fit, minmax(min(100%, 240px), 1fr))`,gap:`md`,children:[(0,Y.jsx)(Ue,{theme:`shadow`,as:`section`,"aria-labelledby":`home-headcount`,children:(0,Y.jsxs)(M,{gap:`xl`,justify:`between`,height:`fill`,children:[We(Be(`headcount`),`Heading/1`),(0,Y.jsxs)(M,{gap:`xs`,children:[(0,Y.jsx)(v,{size:`md`,items:cl.slice(0,4).map(e=>({...ul(e),background:`subtle`}))}),(0,Y.jsx)(j,{textStyle:`Body/Small/Regular`,tone:`light`,children:`${W(al.length,`team`)} · ${W(new Set(cl.map(e=>e.country)).size,`country`,`countries`)}`})]})]})}),(0,Y.jsx)(H,{columns:1,gap:`md`,children:[`on-leave`,`open`].map(e=>Ge(Be(e)))})]})]})]}),(0,Y.jsxs)(M,{as:`section`,gap:`md`,"aria-labelledby":`home-apps`,children:[(0,Y.jsx)(V,{level:2,id:`home-apps`,children:`Your apps`}),(0,Y.jsx)(H,{columns:{mobile:1,tablet:3,desktop:3},gap:`md`,children:Ke.map(e=>(0,Y.jsx)(Ue,{onClick:()=>b({module:e.module}),children:(0,Y.jsxs)(M,{direction:`row`,gap:`md`,align:`center`,children:[(0,Y.jsx)(_e,{icon:e.icon,theme:e.theme,size:`md`}),(0,Y.jsxs)(M,{gap:`none`,children:[(0,Y.jsx)(V,{level:3,children:nu[e.module].title}),(0,Y.jsx)(j,{textStyle:`Body/Small/Regular`,tone:`base`,children:e.caption})]})]})},e.module))})]})]}),(0,Y.jsxs)(Me,{open:ee,onOpenChange:te,title:`Request time off`,description:`${fu.name} gets it for approval.`,onSubmit:Ne.handleSubmit,primaryAction:{label:`Send request`},secondaryAction:{label:`Cancel`},children:[(0,Y.jsx)(ke,{legend:`Leave type`,kind:`radio`,children:yl.filter(e=>e.active).map(e=>{let t=A.find(t=>t.kind===e.id);return(0,Y.jsx)(E,{label:`${e.emoji} ${e.name}`,...Ne.radioField(`kind`,e.id),caption:t?`${nl(t.available)} left${t.pending?` · ${nl(t.pending)} pending`:``}`:void 0},e.id)})}),(0,Y.jsxs)(H,{columns:{mobile:1,desktop:2},gap:`md`,align:`start`,children:[(0,Y.jsx)(n,{label:`First day`,...Ne.dateField(`start`)}),(0,Y.jsx)(n,{label:`Last day`,helpText:Ie?W(Ie,`working day`):void 0,...Ne.dateField(`end`)})]}),(0,Y.jsx)(F,{label:`Note`,labelOptional:!0,placeholder:`Family trip to Da Lat`,...Ne.field(`note`)})]})]})}var Pu=`/**
 * Template: HR · Home. The HR workspace's landing page on the icon rail (HrShell module="home"):
 * - Zen AI greets Alex. Its suggestions start real tasks: a leave request form, short answers from the workspace data
 *   and a jump to Tasks. + attaches a file from the device to the next prompt; the microphone fills the prompt.
 * - Today: the requests waiting for Alex (approve or decline in place, with Undo; a row opens the request in a Side
 *   Panel), who's out today, this week or next week, and the next public holiday on Alex's calendar, the page's one Solid card.
 * - Studio at a glance: the month's spend over the last six, the headcount with its faces, who is on leave and what is open;
 *   each chevron opens its breakdown in a Side Panel.
 * - Your apps: Time off, Expenses and Workbench, each with where Alex stands.
 *
 * Copy it with ./HrShell, ./data and ./assets into your app and replace the sample data. Render it inside your app's
 * <ZenProvider>. Uses only @zen-ds/react components, no custom CSS.
 */
import { useContext, useEffect, useRef, useState, type ReactNode } from "react";
import {
  AiChatBlock,
  AiChatBubble,
  AiChatField,
  AiChatThread,
  Avatar,
  Badge,
  BadgeCounter,
  Box,
  Card,
  Chip,
  DateField,
  DescriptionList,
  DockIcon,
  EmptyState,
  FileIcon,
  FormFieldset,
  Grid,
  Heading,
  IconButton,
  List, ListBox,
  ListItem,
  ModalForm,
  RadioButton,
  Segmented,
  SidePanel,
  Stack,
  Tag,
  Text,
  TextAreaField,
  fileIconFormatOf,
  plural,
  useFormState,
  useToast,
  useZen,
  type AiChatSuggestion,
  type DockIconTheme,
  type IconName,
  type MetricTrendDirection,
  AvatarStack,
  BarChart,
  MetricTrend,
} from "@zen-ds/react";
import { HrRouterContext, HrShell, hrModules, type HrModule, type HrNavigate } from "./HrShell";
import {
  assistantAnswer,
  avatarOf,
  claimStatusTheme,
  currentUser,
  daysFromToday,
  expenseCategories,
  expenseClaims,
  formatDate,
  formatDays,
  formatMoney,
  formatRange,
  formatRelative,
  leaveBalances,
  leaveDays,
  leaveKindList,
  leaveKinds,
  leaveRequests,
  leaveStatusTheme,
  monthlySpend,
  nextHoliday,
  now,
  people,
  peopleOff,
  personList,
  tasks,
  teamList,
  teams,
  toDate,
  toIsoDay,
  today,
  workspace,
  type ExpenseCategoryId,
  type ExpenseClaim,
  type LeaveKindId,
  type LeaveRequest,
  type MonthlySpend,
} from "./data";

/* ── Data: the signed-in person, the calendar around today and the studio figures ─────────────────────────────── */
const me = currentUser;
const myManager = people[me.manager ?? me.id];
/** Headcount when Q2 closed: the Headcount tile compares against it. */
const lastQuarterHeadcount = 46;

const shiftDay = (day: string, by: number) => { const date = toDate(day); date.setDate(date.getDate() + by); return toIsoDay(date); };
const monday = shiftDay(today, -((toDate(today).getDay() + 6) % 7));
type Period = "today" | "week" | "next";
/** Who's out: today, the rest of this week, and next week (Monday to Sunday). */
const periods: Record<Period, { label: string; from: string; to: string }> = {
  today: { label: "Today", from: today, to: today },
  week: { label: "This week", from: today, to: shiftDay(monday, 6) },
  next: { label: "Next week", from: shiftDay(monday, 7), to: shiftDay(monday, 13) },
};
const outDuring = (requests: LeaveRequest[], { from, to }: { from: string; to: string }) =>
  requests.filter((request) => request.status === "Approved" && request.start <= to && request.end >= from).sort((a, b) => a.start.localeCompare(b.start));

const monthTotal = (month: MonthlySpend) => Object.values(month.spend).reduce((sum, amount) => sum + amount, 0);
const [lastMonth, thisMonth] = monthlySpend.slice(-2);
const spendChange = Math.round((monthTotal(thisMonth) / monthTotal(lastMonth) - 1) * 100);

const myOpenTasks = tasks.filter((task) => task.assignees.includes(me.id) && task.status !== "Done").sort((a, b) => a.due.localeCompare(b.due));
const holiday = nextHoliday(me.country);
const holidayDate = holiday ? formatDate(holiday.start, { year: holiday.start.slice(0, 4) !== today.slice(0, 4) }) : "";
/** A ladder timestamp inside a sentence: "yesterday at 5:40 pm", while "Friday at 2:15 pm" keeps its capital. */
const midSentence = (text: string) => (/^(Just now|Yesterday|Tomorrow)/.test(text) ? text.charAt(0).toLowerCase() + text.slice(1) : text);
const inDays = (day: string) => { const gap = daysFromToday(day); return gap === 0 ? "today" : gap === 1 ? "tomorrow" : \`in \${plural(gap, "day")}\`; };
const greeting = (() => { const hour = toDate(now).getHours(); return hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening"; })();

/** Rows drop the year inside this year: "Oct 12 – Oct 14"; other years keep it ("Dec 28, 2026 – Jan 4, 2027"). */
const rowRange = (start: string, end: string) => {
  const year = today.slice(0, 4);
  if (!start.startsWith(year) || !end.startsWith(year)) return formatRange(start, end);
  return start === end ? formatDate(start, { year: false }) : \`\${formatDate(start, { year: false })} – \${formatDate(end, { year: false })}\`;
};
/**
 * A leave row's caption: "🏝️ Annual leave · Oct 12 – Oct 14", with the working days when there is room. Colour emoji
 * take the alpha of \`color\`, and the caption is Content/Neutral/Base (alpha), so the emoji gets its own opaque span.
 */
const leaveCaption = (request: LeaveRequest, withDays = false) => <>
  <Text as="span" textStyle="Body/Small/Regular" tone="strongest">{leaveKinds[request.kind].emoji}</Text>
  {\` \${leaveKinds[request.kind].name} · \${rowRange(request.start, request.end)}\${withDays ? \` · \${formatDays(request.days)}\` : ""}\`}
</>;
/** People lead their rows with a Medium Subtle Avatar, like the Inbox (initials in their colour, or a photo). */
const personAvatar = (id: LeaveRequest["person"]) => <Avatar size="md" background="subtle" {...avatarOf(people[id])} alt="" />;

/* ── Form helpers: DateField speaks MM/DD/YYYY, the data ISO days ─────────────────────────────────────────────── */
type LeaveValues = { kind: string; start: string; end: string; note: string };
const blankLeave: LeaveValues = { kind: "annual", start: "", end: "", note: "" };
const fromFieldDate = (text: string) => {
  const match = /^(\\d{1,2})\\/(\\d{1,2})\\/(\\d{4})$/.exec(text.trim());
  if (!match) return null;
  const date = new Date(Number(match[3]), Number(match[1]) - 1, Number(match[2]));
  return date.getMonth() === Number(match[1]) - 1 ? toIsoDay(date) : null;
};

type Message = { id: number; side: "you" | "ai"; text: string; /** The file sent with a prompt. */ file?: string };
type Panel = { type: "leave" | "claim" | "metric"; id: string };
type Kpi = { id: string; label: string; value: string; trend: { direction: MetricTrendDirection; label: string; subLabel?: string } };

export function HrHomeTemplate() {
  const { toast, dismiss } = useToast();
  const phone = useZen()?.breakpoint === "mobile";
  const router = useContext(HrRouterContext);
  const [requests, setRequests] = useState(leaveRequests);
  const [claims, setClaims] = useState(expenseClaims);
  const [period, setPeriod] = useState<Period>("today");
  const [panel, setPanel] = useState<Panel | null>(null);
  const [requesting, setRequesting] = useState(false);

  /* ── Navigation: App Shell › HR workspace routes it; on its own the page names what isn't in this demo ── */
  const navigate: HrNavigate = (target) => {
    if (target.module === "home") return;
    const { title, sections } = hrModules[target.module];
    const pages = sections.flatMap((section) => section.items.flatMap((item) => [item, ...(item.children ?? [])]));
    toast({ title: \`\${pages.find((item) => item.id === target.page)?.label ?? title} isn't part of this demo\` });
  };
  const go = (target: { module: HrModule; page?: string }) => { setPanel(null); (router ?? navigate)(target); };

  /* ── Everything below follows the local state, so decisions and new requests show up at once ── */
  const leaveToReview = requests.filter((request) => request.approver === me.id && request.status === "Pending");
  const claimsToReview = claims.filter((claim) => claim.approver === me.id && claim.status === "Submitted");
  const waiting = leaveToReview.length + claimsToReview.length;
  const openLeave = requests.filter((request) => request.status === "Pending");
  const openClaims = claims.filter((claim) => claim.status === "Submitted");
  const offToday = peopleOff(today, requests);
  const offYesterday = peopleOff(shiftDay(today, -1), requests);
  const out = outDuring(requests, periods[period]);
  const balances = leaveBalances(requests);
  const annual = balances.find((balance) => balance.kind === "annual")!;
  const myPendingLeave = requests.filter((request) => request.person === me.id && request.status === "Pending");
  const mySubmitted = claims.filter((claim) => claim.person === me.id && claim.status === "Submitted").length;
  const myDrafts = claims.filter((claim) => claim.person === me.id && claim.status === "Draft").length;

  /* ── Approvals: act first, then offer Undo. A decided request leaves the list: its open panel closes and focus moves
     to the row that takes its place (or the card's empty state) ── */
  const waitingRef = useRef<HTMLElement>(null);
  const waitingIds = [...leaveToReview, ...claimsToReview].map((item) => item.id);
  const refocus = (id: string) => {
    const index = waitingIds.indexOf(id);
    requestAnimationFrame(() => {
      const rows = waitingRef.current?.querySelectorAll<HTMLElement>("li > button");
      (rows?.length ? rows[Math.min(index, rows.length - 1)] : waitingRef.current?.querySelector<HTMLElement>("button"))?.focus();
    });
  };
  const decideLeave = (request: LeaveRequest, status: "Approved" | "Declined") => {
    setRequests((list) => list.map((item) => (item.id === request.id ? { ...item, status, decided: now } : item)));
    setPanel((open) => (open?.id === request.id ? null : open));
    refocus(request.id);
    const toastId = toast({ title: \`Leave request \${status.toLowerCase()}\`, children: \`\${people[request.person].name} · \${formatRange(request.start, request.end)}\`,
      action: { label: "Undo", onClick: () => { setRequests((list) => list.map((item) => (item.id === request.id ? request : item))); dismiss(toastId); } } });
  };
  const decideClaim = (claim: ExpenseClaim, status: "Approved" | "Rejected") => {
    setClaims((list) => list.map((item) => (item.id === claim.id ? { ...item, status, decided: now } : item)));
    setPanel((open) => (open?.id === claim.id ? null : open));
    refocus(claim.id);
    const toastId = toast({ title: \`Expense claim \${status.toLowerCase()}\`, children: \`\${people[claim.person].name} · \${claim.title} · \${formatMoney(claim.amount)}\`,
      action: { label: "Undo", onClick: () => { setClaims((list) => list.map((item) => (item.id === claim.id ? claim : item))); dismiss(toastId); } } });
  };

  /* ── Zen AI: a prompt shows the thinking dots, then a short answer from the page's data; Stop cancels it ── */
  const [messages, setMessages] = useState<Message[]>([]);
  const [thinking, setThinking] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  // + picks a file on the device; it goes out with the next prompt.
  const [file, setFile] = useState<string | null>(null);
  const attach = () => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/jpeg,image/png,application/pdf";
    input.onchange = () => { const picked = input.files?.[0]; if (picked) setFile(picked.name); };
    input.click();
  };
  // The microphone fills the prompt with what it heard (a set sentence in this sample): the field remounts with the
  // text and the caret waits at its end.
  const fieldRef = useRef<HTMLElement>(null);
  const [dictation, setDictation] = useState({ key: 0, text: "" });
  useEffect(() => {
    const prompt = dictation.key ? fieldRef.current?.querySelector("textarea") : null;
    prompt?.focus();
    prompt?.setSelectionRange(prompt.value.length, prompt.value.length);
  }, [dictation.key]);
  const names = (list: LeaveRequest[]) => list.map((request) => people[request.person].name).join(" and ");
  const answer = (prompt: string, attached?: string) => {
    if (attached) return \`I have \${attached}. I can file it as an expense claim, or add it to a sick leave request as a doctor's note.\`;
    const waitingLine = waiting ? \`\${plural(waiting, "request")} \${waiting === 1 ? "is" : "are"} waiting for your approval\` : "nothing is waiting for your approval";
    if (/approv|review|wait/i.test(prompt)) {
      if (!waiting) return "Nothing is waiting for your approval.";
      return \`\${plural(leaveToReview.length, "leave request")} and \${plural(claimsToReview.length, "expense claim")} are waiting for you, the oldest from \${people[[...leaveToReview, ...claimsToReview].sort((a, b) => (a.submitted ?? "").localeCompare(b.submitted ?? ""))[0].person].name}.\`;
    }
    if (/balance|leave|time off|holiday/i.test(prompt)) {
      const pending = annual.pending ? \`, and \${formatDays(annual.pending)} waiting for approval\` : "";
      return \`You have \${formatDays(annual.available)} of annual leave left this year\${pending}.\${holiday ? \` The next public holiday is \${holiday.name}, \${formatDate(holiday.start, { weekday: true })}.\` : ""}\`;
    }
    if (/summar|today|my day/i.test(prompt)) {
      const off = offToday.length ? \`\${names(offToday)} \${offToday.length === 1 ? "is" : "are"} off today\` : "Everyone is in today";
      const due = myOpenTasks.find((task) => daysFromToday(task.due) === 0);
      return \`\${off}, and \${waitingLine}.\${due ? \` \${due.id}, “\${due.title}”, is due today.\` : ""}\`;
    }
    return assistantAnswer(prompt);
  };
  const ask = (text: string) => {
    const attached = file ?? undefined;
    setFile(null);
    setMessages((list) => [...list, { id: list.length, side: "you", text, file: attached }]);
    setThinking(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      setMessages((list) => [...list, { id: list.length, side: "ai", text: answer(text, attached) }]);
      setThinking(false);
    }, 900);
  };
  const stop = () => { window.clearTimeout(timer.current); setThinking(false); };

  /* ── Request time off: a validated form; the request joins the page's data and goes to Alex's manager ── */
  const leaveForm = useFormState({
    initialValues: blankLeave,
    validate: (values) => {
      const start = fromFieldDate(values.start);
      const end = fromFieldDate(values.end);
      const days = start && end && end >= start ? leaveDays(me.id, start, end) : 0;
      const balance = balances.find((item) => item.kind === values.kind);
      const left = balance ? balance.available - balance.pending : 0;
      return {
        start: !start ? "Enter the first day, like 10/26/2026" : start < today ? "Pick today or a later day" : undefined,
        end: !end ? "Enter the last day, like 10/28/2026" : start && end < start ? "The last day can't be before the first day"
          : start && !days ? "Pick at least one working day" : days > left ? \`Only \${formatDays(Math.max(left, 0))} left after your pending requests\` : undefined,
      };
    },
    onSubmit: (values, { reset }) => {
      const start = fromFieldDate(values.start)!;
      const end = fromFieldDate(values.end)!;
      const kind = leaveKinds[values.kind as LeaveKindId];
      const request: LeaveRequest = { id: \`leave-\${Date.now()}\`, person: me.id, kind: kind.id, start, end, days: leaveDays(me.id, start, end), status: "Pending", submitted: now, approver: myManager.id, note: values.note.trim() || undefined };
      setRequests((list) => [request, ...list]);
      setRequesting(false);
      reset();
      const toastId = toast({ title: "Leave request sent", children: \`\${formatDays(request.days)} of \${kind.name.toLowerCase()} · \${formatRange(start, end)}\`,
        action: { label: "View", onClick: () => { dismiss(toastId); go({ module: "time-off", page: "my-leaves" }); } } });
    },
  });
  const pickedStart = fromFieldDate(leaveForm.values.start);
  const pickedEnd = fromFieldDate(leaveForm.values.end);
  const pickedDays = pickedStart && pickedEnd && pickedEnd >= pickedStart ? leaveDays(me.id, pickedStart, pickedEnd) : 0;
  const startRequest = () => { leaveForm.reset(); setRequesting(true); };

  const suggestions: AiChatSuggestion[] = [
    { label: "Request time off", icon: "icon-calendar-plus-line", onClick: startRequest },
    { label: "Summarise my day", icon: "icon-stars-01-line", onClick: () => ask("Summarise my day") },
    { label: "Check my leave balance", icon: "icon-calendar-check-line", onClick: () => ask("How much leave do I have left?") },
    { label: "Open my tasks", icon: "icon-check-square-broken-line", onClick: () => go({ module: "workbench", page: "tasks" }) },
  ];

  /* ── Studio at a glance: one comparison per tile; the chevron opens the breakdown ── */
  const offChange = offToday.length - offYesterday.length;
  const kpis: Kpi[] = [
    { id: "headcount", label: "Headcount", value: \`\${workspace.headcount}\`, trend: { direction: "positive", label: \`\${workspace.headcount - lastQuarterHeadcount}\`, subLabel: "vs. last quarter" } },
    { id: "on-leave", label: "On leave today", value: \`\${offToday.length}\`, trend: { direction: "normal", label: offChange ? \`\${offChange > 0 ? "+" : "−"}\${Math.abs(offChange)}\` : "0", subLabel: "vs. yesterday" } },
    { id: "open", label: "Open requests", value: \`\${openLeave.length + openClaims.length}\`, trend: { direction: "normal", label: String(waiting), subLabel: "waiting for you" } },
    { id: "spend", label: "Spend this month", value: formatMoney(monthTotal(thisMonth), { compact: true }), trend: { direction: "normal", label: \`\${spendChange >= 0 ? "+" : "−"}\${Math.abs(spendChange)}%\`, subLabel: "vs. last month" } },
  ];
  const kpiOf = (id: string) => kpis.find((kpi) => kpi.id === id)!;
  const kpiButton = (kpi: Kpi) => <IconButton size="sm" level="tertiary" icon="icon-chevron-right-line" aria-label={\`\${kpi.label} breakdown\`} onClick={() => setPanel({ type: "metric", id: kpi.id })} />;
  /** A card whose form is its own: the title, the figure with its trend, then a chart or faces. */
  const kpiHead = (kpi: Kpi, figure: "Display/1" | "Heading/1") => (
    <Stack direction="row" gap="md" justify="between" align="start">
      <Stack gap="2xs">
        <Heading level={3} id={\`home-\${kpi.id}\`}>{kpi.label}</Heading>
        <Stack direction="row" gap="xs" align="center" wrap>
          <Text as="span" textStyle={figure} tabularNumbers>{kpi.value}</Text>
          <MetricTrend trend={kpi.trend.direction} subLabel={kpi.trend.subLabel}>{kpi.trend.label}</MetricTrend>
        </Stack>
      </Stack>
      {kpiButton(kpi)}
    </Stack>
  );
  const kpiTile = (kpi: Kpi) => (
    <Card key={kpi.id} theme="shadow" as="section" aria-labelledby={\`home-\${kpi.id}\`}>{kpiHead(kpi, "Heading/1")}</Card>
  );

  /* ── Your apps: where Alex stands in each module ── */
  const apps: Array<{ module: Exclude<HrModule, "home">; caption: string; icon: IconName; theme: DockIconTheme }> = [
    { module: "time-off", icon: "icon-calendar-heart-solid", theme: "violet",
      caption: myPendingLeave.length ? \`\${formatDays(annual.available)} left · \${plural(myPendingLeave.length, "request")} pending\` : \`\${formatDays(annual.available)} of annual leave left\` },
    { module: "expenses", icon: "icon-coin-02-solid", theme: "green",
      caption: [mySubmitted ? \`\${plural(mySubmitted, "claim")} submitted\` : "No claims waiting", myDrafts ? plural(myDrafts, "draft") : ""].filter(Boolean).join(" · ") },
    { module: "workbench", icon: "icon-dataflow-03-solid", theme: "orange",
      caption: \`\${plural(myOpenTasks.length, "open task")}\${myOpenTasks[0] ? \` · \${myOpenTasks[0].id} due \${daysFromToday(myOpenTasks[0].due) === 0 ? "today" : formatDate(myOpenTasks[0].due, { year: false })}\` : ""}\` },
  ];

  /* ── Rows ── */
  const approvalActions = (name: string, onApprove: () => void, onDecline: () => void, decline: string) => (
    <>
      <IconButton appearance="flat" level="primary" size="md" icon="icon-check-line" aria-label={\`Approve \${name}'s request\`} onClick={onApprove} />
      <IconButton appearance="flat" level="primary" size="md" icon="icon-x-line" aria-label={\`\${decline} \${name}'s request\`} onClick={onDecline} />
    </>
  );
  // A row that opens the request stays selected while its panel is open.
  const leaveRow = (request: LeaveRequest, trailing?: ReactNode, onClick?: () => void) => (
    <ListItem key={request.id} title={people[request.person].name} caption={leaveCaption(request, Boolean(onClick) && !phone)} leading={personAvatar(request.person)} trailing={trailing}
      onClick={onClick} selected={Boolean(onClick) && panel?.type === "leave" && panel.id === request.id} />
  );

  /* ── The docked Side Panel: a request to decide, or a KPI breakdown ── */
  const openedLeave = panel?.type === "leave" ? requests.find((request) => request.id === panel.id) : undefined;
  const openedClaim = panel?.type === "claim" ? claims.find((claim) => claim.id === panel.id) : undefined;
  const openedKpi = panel?.type === "metric" ? kpis.find((kpi) => kpi.id === panel.id) : undefined;
  const close = (open: boolean) => { if (!open) setPanel(null); };
  const personHeader = (id: LeaveRequest["person"]) => (
    <List aria-label="Requested by">
      <ListItem title={people[id].name} caption={\`\${people[id].role} · \${teams[people[id].team].name}\`} leading={personAvatar(id)} />
    </List>
  );

  let sidePanel: ReactNode;
  if (openedLeave) {
    const kind = leaveKinds[openedLeave.kind];
    const left = leaveBalances(requests, openedLeave.person).find((balance) => balance.kind === openedLeave.kind);
    const pending = openedLeave.status === "Pending";
    sidePanel = (
      <SidePanel type="standard" title="Leave request" description={\`Sent \${midSentence(formatRelative(openedLeave.submitted))}\`} open onOpenChange={close}
        primaryAction={pending ? { label: "Approve", onClick: () => decideLeave(openedLeave, "Approved") } : undefined}
        secondaryAction={pending ? { label: "Decline", onClick: () => decideLeave(openedLeave, "Declined") } : undefined}>
        <Stack gap="lg">
          {personHeader(openedLeave.person)}
          <DescriptionList divider items={[
            { term: "Status", description: <Badge theme={leaveStatusTheme[openedLeave.status]} background="subtle">{openedLeave.status}</Badge> },
            { term: "Leave type", description: \`\${kind.emoji} \${kind.name}\` },
            { term: "Dates", description: formatRange(openedLeave.start, openedLeave.end) },
            { term: "Working days", description: formatDays(openedLeave.days) },
            ...(left ? [{ term: \`\${kind.name} left\`, description: formatDays(left.available) }] : []),
            ...(openedLeave.note ? [{ term: "Note", description: openedLeave.note }] : []),
          ]} />
        </Stack>
      </SidePanel>
    );
  } else if (openedClaim) {
    const category = expenseCategories[openedClaim.category];
    const submitted = openedClaim.status === "Submitted";
    sidePanel = (
      <SidePanel type="standard" title="Expense claim" description={openedClaim.submitted ? \`\${openedClaim.id} · Sent \${midSentence(formatRelative(openedClaim.submitted))}\` : openedClaim.id} open onOpenChange={close}
        primaryAction={submitted ? { label: "Approve", onClick: () => decideClaim(openedClaim, "Approved") } : undefined}
        secondaryAction={submitted ? { label: "Reject", onClick: () => decideClaim(openedClaim, "Rejected") } : undefined}>
        <Stack gap="lg">
          {personHeader(openedClaim.person)}
          <DescriptionList divider items={[
            { term: "Status", description: <Badge theme={claimStatusTheme[openedClaim.status]} background="subtle">{openedClaim.status}</Badge> },
            { term: "Amount", description: formatMoney(openedClaim.amount), emphasis: true },
            { term: "Description", description: openedClaim.title },
            { term: "Merchant", description: openedClaim.merchant },
            { term: "Category", description: category.name },
            { term: "Date", description: formatDate(openedClaim.spent) },
            { term: "Receipt", description: openedClaim.receipt ?? "Missing" },
            ...(openedClaim.note ? [{ term: "Note", description: openedClaim.note }] : []),
          ]} />
        </Stack>
      </SidePanel>
    );
  } else if (openedKpi) {
    const spendRows = (Object.entries(thisMonth.spend) as Array<[ExpenseCategoryId, number]>).sort((a, b) => b[1] - a[1]);
    const breakdown: Record<string, ReactNode> = {
      headcount: <DescriptionList divider items={[
        ...teamList.map((team) => ({ term: team.name, description: plural(team.headcount, "person", "people") })),
        { term: "Studio", description: plural(workspace.headcount, "person", "people"), emphasis: true },
      ]} />,
      "on-leave": offToday.length
        ? <List aria-label="On leave today">{offToday.map((request) => leaveRow(request))}</List>
        : <EmptyState title="No one is off today" headingLevel={3} size="sm" icon="icon-calendar-heart-line">Approved leave shows up here.</EmptyState>,
      open: (
        <List aria-label="Open requests">
          {openLeave.map((request) => leaveRow(request, <Badge size="sm" theme={leaveStatusTheme[request.status]} background="subtle">{request.status}</Badge>))}
          {openClaims.map((claim) => (
            <ListItem key={claim.id} title={people[claim.person].name} caption={\`\${claim.title} · \${formatMoney(claim.amount)}\`} leading={personAvatar(claim.person)}
              trailing={<Badge size="sm" theme={claimStatusTheme[claim.status]} background="subtle">{claim.status}</Badge>} />
          ))}
        </List>
      ),
      spend: <DescriptionList divider items={[
        ...spendRows.map(([id, amount]) => ({ term: expenseCategories[id].name, description: formatMoney(amount) })),
        { term: "Total", description: formatMoney(monthTotal(thisMonth)), emphasis: true },
      ]} />,
    };
    sidePanel = (
      <SidePanel type="standard" size="small" title={openedKpi.label} description={\`\${openedKpi.value} · \${openedKpi.trend.label}\`} open onOpenChange={close}
        primaryAction={openedKpi.id === "spend" ? { label: "Open expenses", onClick: () => go({ module: "expenses", page: "overviews" }) } : undefined}>
        {breakdown[openedKpi.id]}
      </SidePanel>
    );
  }

  return (
    <HrShell module="home" onNavigate={navigate} sidePanel={sidePanel}>
      {/* Full width like the other HR pages (backlog batch 6b, user 2026-10-07): the Body sets the page margins. */}
      <Stack gap="xl">
        {/* Zen AI: the greeting, a short thread once Alex asks, and the prompt. The greeting is the page's h1 (it is the
            title people see, in Heading/1), so the sections under it are h2 Heading/4. */}
        <AiChatBlock headingLevel={1} greeting={\`\${greeting}, \${me.name.split(" ")[0]}. How can I help?\`} suggestions={suggestions}>
          {messages.length ? (
            <AiChatThread aria-label="Conversation with Zen AI">
              {messages.map((message) => (
                <AiChatBubble key={message.id} side={message.side}>
                  {/* A prompt sent with a file shows the file above it. */}
                  {message.file ? (
                    <Stack gap="xs" align="end">
                      <Stack direction="row" gap="2xs" align="center">
                        <FileIcon format={fileIconFormatOf(message.file)} />
                        <Text as="span" textStyle="Body/Base/Medium">{message.file}</Text>
                      </Stack>
                      <Text as="span">{message.text}</Text>
                    </Stack>
                  ) : message.text}
                </AiChatBubble>
              ))}
              {thinking ? <AiChatBubble side="ai" thinking /> : null}
            </AiChatThread>
          ) : null}
          {file ? (
            <Stack direction="row" gap="2xs">
              <Tag leading={<FileIcon format={fileIconFormatOf(file)} />} remove onRemove={() => setFile(null)}>{file}</Tag>
            </Stack>
          ) : null}
          <Box ref={fieldRef}>
            <AiChatField key={dictation.key} defaultValue={dictation.text} fieldStyle="surface" placeholder="Ask Zen AI" busy={thinking} onStop={stop} onSubmit={ask}
              onAttach={attach} onVoice={() => setDictation((current) => ({ key: current.key + 1, text: "What's waiting for my approval?" }))} />
          </Box>
        </AiChatBlock>

        {/* Today: what needs Alex, who's away and the next day off. Tablets and phones stack the columns. */}
        <Stack as="section" gap="md" aria-labelledby="home-today">
          <Stack direction="row" gap="xs" align="baseline" wrap>
            <Heading level={2} id="home-today">Today</Heading>
            <Text as="span" textStyle="Body/Small/Regular" tone="light">{formatDate(today, { weekday: true, year: false })}</Text>
          </Stack>
          <Grid columns={{ mobile: 1, tablet: 1, desktop: "minmax(0, 2fr) minmax(360px, 1fr)" }} gap="md">
            {/* Rows (grouped under kickers) → a ListBox: the title and count in its Header-Slot. */}
            <ListBox as="section" theme="shadow" aria-labelledby="home-waiting" ref={waitingRef}
              header={<Stack direction="row" gap="xs" align="center">
                <Heading level={3} id="home-waiting">Waiting for you</Heading>
                {waiting ? <BadgeCounter value={waiting} /> : null}
              </Stack>}>
              {/* Kicker → rows xs (the rows pad 12px above and below themselves); group → group lg (24). */}
              <Stack gap="lg">
                {leaveToReview.length ? (
                  <Stack gap="xs">
                    <Heading level={4} textStyle="Body/Small/Bold" tone="light" id="home-waiting-leave">Leave requests</Heading>
                    <List aria-labelledby="home-waiting-leave">
                      {leaveToReview.map((request) => leaveRow(request,
                        approvalActions(people[request.person].name, () => decideLeave(request, "Approved"), () => decideLeave(request, "Declined"), "Decline"),
                        () => setPanel({ type: "leave", id: request.id })))}
                    </List>
                  </Stack>
                ) : null}
                {claimsToReview.length ? (
                  <Stack gap="xs">
                    <Heading level={4} textStyle="Body/Small/Bold" tone="light" id="home-waiting-claims">Expense claims</Heading>
                    <List aria-labelledby="home-waiting-claims">
                      {claimsToReview.map((claim) => (
                        <ListItem key={claim.id} title={people[claim.person].name} leading={personAvatar(claim.person)}
                          // Phones keep the caption to two lines: the amount and category (the panel has the rest).
                          caption={phone ? \`\${formatMoney(claim.amount)} · \${expenseCategories[claim.category].name}\` : \`\${claim.title} · \${formatMoney(claim.amount)}\`}
                          trailing={approvalActions(people[claim.person].name, () => decideClaim(claim, "Approved"), () => decideClaim(claim, "Rejected"), "Reject")}
                          onClick={() => setPanel({ type: "claim", id: claim.id })} selected={panel?.type === "claim" && panel.id === claim.id} />
                      ))}
                    </List>
                  </Stack>
                ) : null}
              </Stack>
              {waiting ? null : (
                <EmptyState title="No requests to review" headingLevel={4} size="sm" icon="icon-check-circle-line"
                  secondaryAction={{ label: "Open approvals", onClick: () => go({ module: "time-off", page: "approvals" }) }}>
                  Leave requests and expense claims from your team show up here.
                </EmptyState>
              )}
            </ListBox>

            <Stack gap="md">
              <ListBox as="section" theme="shadow" aria-labelledby="home-out"
                header={<>
                  <Heading level={3} id="home-out">Who's out</Heading>
                  {/* A phone can't fit three equal segments, so it gets a single-choice row of Normal chips: Small, and
                      Gap/XSmall (8px) apart as every chip row (user 2026-10-24); they wrap on a narrower phone. */}
                  {phone ? (
                    <Stack direction="row" gap="xs" wrap role="group" aria-label="Period">
                      {(Object.keys(periods) as Period[]).map((id) => (
                        <Chip key={id} variant="normal" size="sm" level="primary" selected={id === period} onClick={() => setPeriod(id)}>{periods[id].label}</Chip>
                      ))}
                    </Stack>
                  ) : (
                    <Segmented aria-label="Period" fullWidth value={period} onValueChange={(value) => setPeriod(value as Period)}
                      options={(Object.keys(periods) as Period[]).map((id) => ({ id, label: periods[id].label }))} />
                  )}
                </>}>
                {out.length ? (
                  <List aria-label={\`Out \${periods[period].label.toLowerCase()}\`}>{out.map((request) => leaveRow(request))}</List>
                ) : (
                  <EmptyState title={\`No one is off \${periods[period].label.toLowerCase()}\`} headingLevel={4} size="sm" icon="icon-calendar-heart-line"
                    secondaryAction={{ label: "Open calendar", onClick: () => go({ module: "time-off", page: "calendar" }) }}>
                    Approved leave shows up here.
                  </EmptyState>
                )}
              </ListBox>

              {holiday ? (
                <Grid columns={1} height="fill">
                  <Card theme="solid" color="neutral" as="section" aria-labelledby="home-holiday">
                    <Stack gap="lg" justify="between" height="fill">
                      <Stack direction="row" gap="sm" justify="between" align="center">
                        <Heading level={3} id="home-holiday">Next public holiday</Heading>
                        <IconButton size="sm" level="tertiary" icon="icon-chevron-right-line" aria-label="Open public holidays" onClick={() => go({ module: "time-off", page: "public-holiday" })} />
                      </Stack>
                      <Stack gap="2xs">
                        <Text as="span" textStyle="Heading/1">{holidayDate}</Text>
                        <Text textStyle="Body/Small/Regular" tone="light">{\`\${holiday.name} · \${inDays(holiday.start)}\`}</Text>
                      </Stack>
                    </Stack>
                  </Card>
                </Grid>
              ) : null}
            </Stack>
          </Grid>
        </Stack>

        {/* Studio at a glance: the spend takes one half, the people and what is open the other; they follow the room. */}
        <Stack as="section" gap="md" aria-labelledby="home-studio">
          <Heading level={2} id="home-studio">Studio at a glance</Heading>
          <Grid minColumnWidth={496} gap="md">
            <Card theme="shadow" as="section" aria-labelledby="home-spend">
              <Stack gap="lg">
                {kpiHead(kpiOf("spend"), "Display/1")}
                <BarChart initialIndex={monthlySpend.length - 1} height={180} format={(value) => formatMoney(value, { compact: true, cents: false })}
                  color="var(--zen-color-background-neutral-subtle-default)" activeColor="var(--zen-color-background-support-brand-solid)"
                  aria-label={\`Studio spend per month, \${monthlySpend[0].label} – \${monthlySpend[monthlySpend.length - 1].label}\`}
                  data={monthlySpend.map((month) => ({ label: month.label, value: monthTotal(month) }))} />
              </Stack>
            </Card>
            <Grid columns="repeat(auto-fit, minmax(min(100%, 240px), 1fr))" gap="md">
              <Card theme="shadow" as="section" aria-labelledby="home-headcount">
                <Stack gap="xl" justify="between" height="fill">
                  {kpiHead(kpiOf("headcount"), "Heading/1")}
                  <Stack gap="xs">
                    <AvatarStack size="md" items={personList.slice(0, 4).map((person) => ({ ...avatarOf(person), background: "subtle" as const }))} />
                    <Text textStyle="Body/Small/Regular" tone="light">{\`\${plural(teamList.length, "team")} · \${plural(new Set(personList.map((person) => person.country)).size, "country", "countries")}\`}</Text>
                  </Stack>
                </Stack>
              </Card>
              <Grid columns={1} gap="md">{["on-leave", "open"].map((id) => kpiTile(kpiOf(id)))}</Grid>
            </Grid>
          </Grid>
        </Stack>

        {/* Your apps: each card opens its module. */}
        <Stack as="section" gap="md" aria-labelledby="home-apps">
          <Heading level={2} id="home-apps">Your apps</Heading>
          <Grid columns={{ mobile: 1, tablet: 3, desktop: 3 }} gap="md">
            {apps.map((app) => (
              <Card key={app.module} onClick={() => go({ module: app.module })}>
                <Stack direction="row" gap="md" align="center">
                  <DockIcon icon={app.icon} theme={app.theme} size="md" />
                  <Stack gap="none">
                    <Heading level={3}>{hrModules[app.module].title}</Heading>
                    <Text textStyle="Body/Small/Regular" tone="base">{app.caption}</Text>
                  </Stack>
                </Stack>
              </Card>
            ))}
          </Grid>
        </Stack>
      </Stack>

      <ModalForm open={requesting} onOpenChange={setRequesting} title="Request time off" description={\`\${myManager.name} gets it for approval.\`}
        onSubmit={leaveForm.handleSubmit} primaryAction={{ label: "Send request" }} secondaryAction={{ label: "Cancel" }}>
        {/* Each type shows what is left, so Alex picks one that covers the days. */}
        <FormFieldset legend="Leave type" kind="radio">
          {leaveKindList.filter((kind) => kind.active).map((kind) => {
            const balance = balances.find((item) => item.kind === kind.id);
            return (
              <RadioButton key={kind.id} label={\`\${kind.emoji} \${kind.name}\`} {...leaveForm.radioField("kind", kind.id)}
                caption={balance ? \`\${formatDays(balance.available)} left\${balance.pending ? \` · \${formatDays(balance.pending)} pending\` : ""}\` : undefined} />
            );
          })}
        </FormFieldset>
        <Grid columns={{ mobile: 1, desktop: 2 }} gap="md" align="start">
          <DateField label="First day" {...leaveForm.dateField("start")} />
          <DateField label="Last day" helpText={pickedDays ? plural(pickedDays, "working day") : undefined} {...leaveForm.dateField("end")} />
        </Grid>
        <TextAreaField label="Note" labelOptional placeholder="Family trip to Da Lat" {...leaveForm.field("note")} />
      </ModalForm>
    </HrShell>
  );
}
`,Fu=Kc(Vc),Iu=e=>new Date(Fu.getFullYear(),Fu.getMonth()+e,1),Lu=e=>new Date(Fu.getFullYear(),Fu.getMonth()+e+1,0),Ru=(e,t)=>Array.from({length:t},(t,n)=>qc(Iu(e+n)).slice(0,7)),zu=(e,t=!1)=>Iu(e).toLocaleString(`en-US`,t?{month:`long`,year:`numeric`}:{month:`long`}),Bu=e=>`Q${Math.floor(e.getMonth()/3)+1} ${e.getFullYear()}`,Vu=-(Fu.getMonth()%3),Hu={"this-month":{id:`this-month`,label:`This month`,name:zu(0,!0),previousName:zu(-1),months:Ru(0,1),previous:Ru(-1,1),start:qc(Iu(0)),end:qc(Lu(0))},"last-month":{id:`last-month`,label:`Last month`,name:zu(-1,!0),previousName:zu(-2),months:Ru(-1,1),previous:Ru(-2,1),start:qc(Iu(-1)),end:qc(Lu(-1))},"this-quarter":{id:`this-quarter`,label:`This quarter`,name:Bu(Fu),previousName:Bu(Iu(Vu-3)).split(` `)[0],months:Ru(Vu,3),previous:Ru(Vu-3,3),start:qc(Iu(Vu)),end:qc(Lu(Vu+2))}},Uu=Object.values(Hu),Wu=e=>kl.reduce((t,n)=>t+e.spend[n.id],0),Gu=e=>Pl.filter(t=>e.includes(t.month)),Ku=e=>e.reduce((e,t)=>e+t,0),qu=Bu(Fu),Ju=Nl.filter(e=>e.quarter===qu);function Yu(e){let t=Bu(Kc(e)),n=Ku(Nl.filter(e=>e.quarter===t).map(e=>e.budget)),r=Ku(Pl.filter(n=>Bu(Kc(`${n.month}-01`))===t&&n.month<=e.slice(0,7)).map(Wu));return{quarter:t,budget:n,spent:r,left:n-r,used:n?r/n*100:0}}var Xu=[{id:`all`,label:`All`},...[...kl].sort((e,t)=>Ku(Pl.map(e=>e.spend[t.id]))-Ku(Pl.map(t=>t.spend[e.id]))).slice(0,2).map(e=>({id:e.id,label:e.name}))],Zu=`${Pl[0].label} – ${Pl[Pl.length-1].label} ${Fu.getFullYear()}`,Qu=e=>Q(e,{compact:!0,cents:!1}),$u=sl[ll.manager??ll.id],ed=Math.max(...Ml.map(e=>Number(e.id.replace(`EXP-`,``)))),td=Al.filter(e=>e!==`Draft`).map(e=>({id:e,label:e})),nd=al.map(e=>({id:e.id,label:e.name,leading:e.icon})),rd={submitted:(e,t)=>(e.submitted??``).localeCompare(t.submitted??``),amount:(e,t)=>e.amount-t.amount},id=e=>String(e).padStart(2,`0`),ad=e=>{let t=Kc(e);return`${id(t.getMonth()+1)}/${id(t.getDate())}/${t.getFullYear()}`},od=e=>{let t=/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(e.trim());if(!t)return null;let n=new Date(Number(t[3]),Number(t[1])-1,Number(t[2]));return n.getMonth()===Number(t[1])-1?qc(n):null},sd=e=>{let t=e.replace(/[$,\s]/g,``);return/^\d+(\.\d{1,2})?$/.test(t)?Number(t):NaN},cd=e=>e<1e6?`${Math.max(1,Math.round(e/1e3))} KB`:`${(e/1e6).toFixed(1)} MB`,ld=1e7,ud={title:``,merchant:``,amount:``,category:``,spent:ad(Vc),receipt:``};function dd(){let{toast:e,dismiss:t}=re(),r=we()?.breakpoint===`mobile`,a=(0,J.useId)(),c=(0,J.useId)(),[u,d]=(0,J.useState)(`this-month`),[m,h]=(0,J.useState)(`all`),[_,v]=(0,J.useState)(()=>Ml.filter(e=>e.status!==`Draft`)),[b,x]=(0,J.useState)([]),[S,C]=(0,J.useState)([]),[T,E]=(0,J.useState)({columnId:`submitted`,direction:`desc`}),[O,k]=(0,J.useState)(null),[A,se]=(0,J.useState)(null),[ce,le]=(0,J.useState)(!1),[N,ue]=(0,J.useState)(null),[P,F]=(0,J.useState)(null),I=Hu[u],pe=Gu(I.months),me=Ku(pe.map(Wu)),R=Ku(Gu(I.previous).map(Wu)),z=Yu(I.end),he=_.filter(e=>e.status===`Submitted`),ge=_.filter(e=>e.paid&&e.paid>=I.start&&e.paid<=I.end),B=e=>m===`all`?Wu(e):e.spend[m],ve=Ku(pe.map(B)),ye=Ku(Gu(I.previous).map(B)),be=ye?Math.round((ve-ye)/ye*100):0,U=kl.map(e=>({id:e.id,label:e.name,value:Ku(pe.map(t=>t.spend[e.id]))})).sort((e,t)=>t.value-e.value),Te=[...U.slice(0,4),{id:`other`,label:`Other`,value:Ku(U.slice(4).map(e=>e.value))}],Ee=Pl.findIndex(e=>e.month===I.months[I.months.length-1]),De=(0,J.useMemo)(()=>{let e=_.filter(e=>(!b.length||b.includes(e.status))&&(!S.length||S.includes(sl[e.person].team)));if(!T)return e;let t=T.direction===`asc`?1:-1;return[...e].sort((e,n)=>rd[T.columnId](e,n)*t)},[_,b,S,T]),K=_.find(e=>e.id===O)??null,Oe=()=>{x([]),C([])},ke=t=>{if(t.module===`expenses`&&t.page===`overviews`)return;if(t.module===`home`){e({title:`Home isn't part of this demo`});return}let{title:n,sections:r}=nu[t.module],i=r.flatMap(e=>e.items.flatMap(e=>[e,...e.children??[]])),a=i.find(e=>e.id===(t.page??i[0]?.id));e({title:`${a?.label??n} isn't part of this demo`})},Ae=e=>{se(null),k(e)},Ne=e=>{k(null),se(e)},Pe={spend:()=>({title:`Spend in ${I.name}`,description:`Compared with ${Q(R)} in ${I.previousName}.`,items:[...kl.map(e=>({id:e.id,term:e.name,amount:Ku(pe.map(t=>t.spend[e.id]))})).sort((e,t)=>t.amount-e.amount).map(({id:e,term:t,amount:n})=>({id:e,term:t,description:Q(n)})),{id:`total`,term:`Total`,description:Q(me),emphasis:!0}]}),budget:()=>({title:`${z.quarter} budget`,description:`As of ${Z(I.end)}, across every team.`,items:[{id:`budget`,term:`Budget`,description:Q(z.budget)},{id:`spent`,term:`Spent`,description:Q(z.spent)},{id:`left`,term:`Left`,description:Q(z.left),emphasis:!0}]}),reimbursed:()=>({title:`Reimbursed in ${I.name}`,description:ge.length?`${W(ge.length,`claim`)} paid out.`:`No claims were paid out.`,items:[...ge.map(e=>({id:e.id,term:`${sl[e.person].name} · ${e.title}`,description:Q(e.amount)})),{id:`total`,term:`Total`,description:Q(Ku(ge.map(e=>e.amount))),emphasis:!0}]}),months:()=>({title:`Spend by month`,description:`${Zu}, every category.`,items:[...Pl.map(e=>({id:e.month,term:Kc(`${e.month}-01`).toLocaleString(`en-US`,{month:`long`}),description:Q(Wu(e))})),{id:`total`,term:`Total`,description:Q(Ku(Pl.map(Wu))),emphasis:!0}]})},Fe=()=>{x([`Submitted`]),C([]),document.getElementById(c)?.scrollIntoView({behavior:window.matchMedia(`(prefers-reduced-motion: reduce)`).matches?`auto`:`smooth`,block:`start`})},Ie=Q(Ku(he.map(e=>e.amount)),{compact:!0}),Le=Q(z.left,{compact:!0}),ze=[...he].sort((e,t)=>(e.submitted??``).localeCompare(t.submitted??``))[0],Be=(e,t)=>(0,Y.jsx)(l,{size:`sm`,level:`tertiary`,icon:`icon-chevron-right-line`,"aria-label":e,onClick:t}),He=(e,t)=>v(n=>n.map(n=>n.id===e?{...n,...t}:n)),Ge=(n,r)=>{He(n.id,{status:r,decided:Hc}),k(null);let i=e({title:r===`Approved`?`Claim approved`:`Claim rejected`,children:`${sl[n.person].name} · ${Q(n.amount)}`,action:{label:`Undo`,onClick:()=>{He(n.id,{status:n.status,decided:n.decided}),t(i)}}})},Ke=de({initialValues:ud,validate:e=>{let t=sd(e.amount),n=e.category?Ol[e.category].limit:void 0,r=od(e.spent);return{...e.title.trim()?{}:{title:`Describe the expense, like Taxi to the client workshop`},...e.merchant.trim()?{}:{merchant:`Enter the merchant, like Grab`},...t>0?n&&t>n?{amount:`Enter ${Q(n,{cents:!1})} or less, the ${Ol[e.category].name} limit`}:{}:{amount:`Enter the amount, like 42.50`},...e.category?{}:{category:`Choose a category`},...r?r>`2026-09-30`?{spent:`Pick today or an earlier day`}:{}:{spent:`Enter the date as MM/DD/YYYY`},...e.receipt?{}:{receipt:`Add a photo or PDF of the receipt`}}},onSubmit:n=>{let r=`EXP-${Math.max(ed,..._.map(e=>Number(e.id.replace(`EXP-`,``))))+1}`,i=sd(n.amount);v(e=>[{id:r,person:ll.id,title:n.title.trim(),merchant:n.merchant.trim(),category:n.category,amount:i,spent:od(n.spent)??`2026-09-30`,submitted:Hc,status:`Submitted`,approver:$u.id,receipt:n.receipt},...e]),le(!1);let a=e({title:`Expense submitted`,children:`${Q(i)} sent to ${$u.name} for approval`,action:{label:`View`,onClick:()=>{t(a),Ae(r)}}})}}),qe=()=>{Ke.reset(ud),ue(null),le(!0)},Ye=e=>{let t=e[0];if(!t)return;let n=/\.(jpe?g|png|pdf)$/i.test(t.name)?t.size>ld?`Choose a file under 10 MB`:void 0:`Use a JPG, PNG or PDF file`;if(n){ue(null),Ke.setValue(`receipt`,``,{touch:!0}),Ke.setError(`receipt`,n);return}ue({id:`${t.name}-${t.lastModified}`,name:t.name,size:cd(t.size),state:`uploaded`}),Ke.setValue(`receipt`,t.name,{touch:!0})},Xe=Ke.values.category?Ol[Ke.values.category]:void 0,Ze=(e,t)=>e.includes(t)?e.filter(e=>e!==t):[...e,t],Qe={status:{label:`Status`,options:td,picked:b,setPicked:x},team:{label:`Team`,options:nd,picked:S,setPicked:C}},et=e=>{let{label:t,options:n,picked:a,setPicked:o}=Qe[e],s={variant:`advanced`,size:`md`,dropdown:!0,selectionMode:`multiple`,selected:a.length>0,selectionCount:a.length,onClearSelection:()=>o([])},c=a.length===1?n.find(e=>e.id===a[0])?.label:t;return r?(0,Y.jsx)(i,{...s,"aria-haspopup":`dialog`,"aria-expanded":P===e,onClick:()=>F(e),children:c},e):(0,Y.jsx)(i,{...s,popoverMultiple:!0,popoverLabel:t,popoverItems:n.map(e=>({...e,selected:a.includes(e.id)})),onPopoverSelect:e=>o(Ze(a,e.id)),children:c},e)},tt=P===`status`||P===`team`?Qe[P]:null,nt=(0,Y.jsx)(Re,{name:`icon-check-line`,size:`base`,decorative:!0}),rt=(0,Y.jsx)(oe,{title:`No claims match`,headingLevel:3,size:`sm`,icon:`icon-search-medium-line`,secondaryAction:{label:`Clear filters`,onClick:Oe},children:`Try another status or team.`}),it=K?(()=>{let t=sl[K.person],n=Ol[K.category],r=sl[K.approver],i=K.status===`Submitted`&&K.approver===ll.id;return(0,Y.jsx)(Ce,{type:`standard`,title:K.title,description:`${K.id} · ${K.merchant}`,open:!0,onOpenChange:e=>{e||k(null)},...i?{primaryAction:{label:`Approve claim`,onClick:()=>Ge(K,`Approved`)},secondaryAction:{label:`Reject claim`,onClick:()=>Ge(K,`Rejected`)}}:{},children:(0,Y.jsxs)(M,{gap:`lg`,children:[(0,Y.jsxs)(M,{direction:`row`,gap:`md`,justify:`between`,align:`start`,children:[(0,Y.jsx)(We,{size:`md`,icon:!1,label:`Amount`,value:Q(K.amount)}),(0,Y.jsx)(Ve,{theme:jl[K.status],background:`subtle`,children:K.status})]}),n.limit&&K.amount>n.limit?(0,Y.jsx)(Se,{theme:`warning`,title:`Over the policy limit`,children:`${n.name} claims are capped at ${Q(n.limit,{cents:!1})}.`}):null,K.status===`Rejected`&&K.reply?(0,Y.jsx)(Se,{theme:`negative`,title:`Rejected by ${r.name}`,children:K.reply}):null,(0,Y.jsx)(q,{"aria-label":`Submitted by`,children:(0,Y.jsx)(s,{title:t.name,caption:`${t.role} · ${il[t.team].name}`,leading:(0,Y.jsx)(L,{size:`md`,...ul(t),alt:``})})}),(0,Y.jsx)(Je,{divider:!0,items:[{id:`category`,term:`Category`,description:n.name},{id:`spent`,term:`Date`,description:Z(K.spent)},{id:`submitted`,term:`Submitted`,description:K.submitted?Qc(K.submitted):`Not submitted`},{id:`approver`,term:K.decided?K.status===`Rejected`?`Rejected by`:`Approved by`:`Approver`,description:K.decided?`${r.name} · ${Qc(K.decided)}`:r.name},...K.paid?[{id:`paid`,term:`Paid`,description:Z(K.paid)}]:[],...K.note?[{id:`note`,term:`Note`,description:K.note}]:[]]}),K.receipt?(0,Y.jsxs)(M,{gap:`xs`,children:[(0,Y.jsx)(V,{level:3,children:`Receipt`}),(0,Y.jsx)(q,{"aria-label":`Receipt`,children:(0,Y.jsx)(s,{title:K.receipt,caption:K.receipt.split(`.`).pop()?.toUpperCase(),leading:(0,Y.jsx)(ne,{format:$e(K.receipt),size:`2xl`}),trailing:(0,Y.jsx)(l,{appearance:`flat`,level:`primary`,size:`md`,icon:`icon-download-01-line`,"aria-label":`Download receipt`,onClick:()=>e({title:`Receipt downloaded`,children:K.receipt})})})})]}):null]})})})():null,at=A?Pe[A]():null,ot=at?(0,Y.jsx)(Ce,{type:`standard`,size:`small`,title:at.title,description:at.description,open:!0,onOpenChange:e=>{e||se(null)},children:(0,Y.jsxs)(M,{gap:`lg`,children:[A===`months`?(0,Y.jsx)(y,{initialIndex:Ee,"aria-label":`Spend by category and month, ${Zu}`,format:Qu,height:220,series:kl.map(e=>({id:e.id,label:e.name})),data:Pl.map(e=>({label:e.label,values:e.spend}))},u):null,(0,Y.jsx)(Je,{divider:!0,items:at.items})]})}):null;return(0,Y.jsxs)(uu,{module:`expenses`,page:`overviews`,onNavigate:ke,sidePanel:it??ot??void 0,approvals:_.filter(e=>e.status===`Submitted`&&e.approver===ll.id).length,pageHeader:{title:`Expense overview`,description:`Studio spend across company cards, invoices and expense claims.`,secondary:[{id:`export`,label:`Export`,icon:`icon-download-01-line`,onClick:()=>e({title:`Overview exported`,children:`${I.name} · CSV`})}],primary:{label:`New expense`,onClick:qe}},children:[(0,Y.jsxs)(M,{gap:`xl`,children:[(0,Y.jsxs)(M,{direction:`row`,gap:`sm`,align:`center`,wrap:!0,children:[r?(0,Y.jsx)(i,{variant:`advanced`,size:`md`,dropdown:!0,leading:`icon-calendar-line`,"aria-haspopup":`dialog`,"aria-expanded":P===`period`,onClick:()=>F(`period`),children:I.label}):(0,Y.jsx)(i,{variant:`advanced`,size:`md`,dropdown:!0,leading:`icon-calendar-line`,popoverLabel:`Period`,popoverItems:Uu.map(e=>({id:e.id,label:e.label,selected:e.id===u})),onPopoverSelect:e=>d(e.id),children:I.label}),(0,Y.jsx)(j,{as:`span`,tone:`base`,children:Zc(I.start,I.end)})]}),(0,Y.jsxs)(M,{gap:`md`,children:[(0,Y.jsxs)(H,{as:`section`,"aria-label":`Overview`,columns:`repeat(auto-fit, minmax(min(100%, 560px), 1fr))`,gap:`md`,children:[(0,Y.jsx)(Ue,{theme:`shadow`,as:`section`,"aria-labelledby":`${a}-spend`,children:(0,Y.jsxs)(M,{gap:`lg`,children:[(0,Y.jsxs)(M,{gap:`md`,children:[(0,Y.jsxs)(M,{direction:`row`,gap:`sm`,justify:`between`,align:`center`,children:[(0,Y.jsx)(V,{level:2,id:`${a}-spend`,textStyle:`Body/Base/Bold`,children:m===`all`?`Total spend`:Ol[m].name}),Be(`Open spend by month`,()=>Ne(`months`))]}),(0,Y.jsxs)(M,{direction:`row`,gap:`sm`,justify:`between`,align:`center`,wrap:!0,children:[(0,Y.jsxs)(M,{direction:`row`,gap:`sm`,align:`center`,width:`hug`,wrap:!0,children:[(0,Y.jsx)(j,{as:`span`,textStyle:`Display/1`,tabularNumbers:!0,children:Q(ve,{compact:!0})}),(0,Y.jsx)(G,{trend:`normal`,subLabel:`vs. ${I.previousName}`,children:`${be>0?`+`:be<0?`−`:``}${Math.abs(be)}%`})]}),(0,Y.jsx)(ae,{"aria-label":`Category`,value:m,onValueChange:h,options:Xu})]})]}),(0,Y.jsx)(D,{initialIndex:Ee,format:Qu,height:r?200:260,color:`var(--zen-color-background-neutral-subtle-default)`,activeColor:`var(--zen-color-background-support-brand-solid)`,"aria-label":`${m===`all`?`Total spend`:`${Ol[m].name} spend`} per month, ${Zu}`,data:Pl.map(e=>({label:e.label,value:B(e)}))},`${u}-${m}`)]})}),(0,Y.jsxs)(H,{columns:`repeat(auto-fit, minmax(min(100%, 260px), 1fr))`,gap:`md`,children:[(0,Y.jsxs)(M,{gap:`md`,children:[(0,Y.jsx)(Ue,{theme:`solid`,color:`neutral`,as:`section`,"aria-labelledby":`${c}-waiting`,children:(0,Y.jsxs)(M,{gap:`xl`,children:[(0,Y.jsxs)(M,{direction:`row`,gap:`sm`,justify:`between`,align:`center`,children:[(0,Y.jsx)(V,{level:2,id:`${c}-waiting`,textStyle:`Body/Base/Bold`,children:`Awaiting approval`}),(0,Y.jsx)(Ve,{theme:`inverse`,leadingIcon:!1,children:W(he.length,`claim`)})]}),(0,Y.jsxs)(M,{gap:`2xs`,children:[(0,Y.jsx)(j,{as:`span`,textStyle:`Heading/1`,tabularNumbers:!0,children:Ie}),(0,Y.jsx)(j,{textStyle:`Body/Small/Regular`,tone:`light`,children:ze?`${sl[ze.person].name} has waited longest, since ${Z(ze.submitted??ze.spent,{year:!1})}.`:`Every claim has an answer.`})]}),ze?(0,Y.jsx)(f,{level:`tertiary`,onClick:Fe,children:`Review claims`}):null]})}),(0,Y.jsx)(H,{columns:1,height:`fill`,children:(0,Y.jsx)(Ue,{theme:`shadow`,as:`section`,"aria-labelledby":`${a}-left`,children:(0,Y.jsxs)(M,{gap:`md`,children:[(0,Y.jsxs)(M,{direction:`row`,gap:`sm`,justify:`between`,align:`center`,children:[(0,Y.jsx)(V,{level:2,id:`${a}-left`,textStyle:`Body/Base/Bold`,children:`${z.quarter.split(` `)[0]} budget left`}),Be(`Open the ${z.quarter} budget`,()=>Ne(`budget`))]}),(0,Y.jsxs)(M,{gap:`xs`,children:[(0,Y.jsx)(j,{as:`span`,textStyle:`Heading/1`,tabularNumbers:!0,children:Le}),(0,Y.jsx)(je,{theme:`status`,scale:`quota`,value:z.used,label:`${Math.round(z.used)}% used`,"aria-label":`${z.quarter} budget used`})]})]})})})]}),(0,Y.jsx)(Ue,{theme:`shadow`,as:`section`,"aria-labelledby":`${a}-split`,children:(0,Y.jsxs)(M,{gap:`md`,children:[(0,Y.jsxs)(M,{direction:`row`,gap:`sm`,justify:`between`,align:`center`,children:[(0,Y.jsx)(V,{level:2,id:`${a}-split`,textStyle:`Body/Base/Bold`,children:`By category`}),Be(`Open spend by category`,()=>Ne(`spend`))]}),(0,Y.jsx)(w,{size:`medium`,value:`${Math.round(Te[0].value/me*100)}%`,label:Te[0].label,format:Qu,"aria-label":`Spend by category, ${I.name}`,data:Te},u)]})})]})]}),(0,Y.jsxs)(H,{columns:{mobile:1,tablet:1,desktop:`minmax(0, 2fr) minmax(280px, 1fr)`},gap:`md`,children:[(0,Y.jsx)(Ue,{theme:`shadow`,as:`section`,"aria-labelledby":a,children:(0,Y.jsxs)(M,{gap:`xs`,children:[(0,Y.jsxs)(M,{gap:`3xs`,children:[(0,Y.jsx)(V,{level:2,textStyle:`Body/Base/Bold`,id:a,children:`Team budgets`}),(0,Y.jsx)(j,{textStyle:`Body/Small/Regular`,tone:`light`,children:`${qu} · ${Zc(Hu[`this-quarter`].start,Hu[`this-quarter`].end)}`})]}),(0,Y.jsx)(q,{"aria-labelledby":a,children:Ju.map(e=>{let t=e.budget-e.spent,n=e.spent/e.budget*100,r=`${Math.round(n)}%`;return(0,Y.jsx)(s,{title:il[e.team].name,leading:(0,Y.jsx)(_e,{icon:il[e.team].icon,theme:`neutral`,background:`solid`,size:`lg`}),trailing:(0,Y.jsxs)(M,{gap:`3xs`,align:`end`,minWidth:88,children:[(0,Y.jsx)(j,{as:`span`,textStyle:`Heading/4`,tabularNumbers:!0,children:r}),(0,Y.jsx)(j,{as:`span`,textStyle:`Body/Small/Regular`,tone:`light`,children:`${Q(Math.abs(t),{compact:!0,cents:!1})} ${t<0?`over`:`left`}`})]}),children:(0,Y.jsxs)(M,{gap:`xs`,children:[(0,Y.jsxs)(M,{direction:`row`,gap:`2xs`,align:`center`,wrap:!0,children:[(0,Y.jsx)(j,{as:`span`,textStyle:`Body/Base/Bold`,children:il[e.team].name}),(0,Y.jsx)(j,{as:`span`,textStyle:`Body/Small/Regular`,tone:`light`,children:`${Q(e.spent,{cents:!1})} of ${Q(e.budget,{cents:!1})}`})]}),(0,Y.jsx)(je,{theme:`status`,scale:`quota`,value:Math.min(n,100),"aria-label":`${il[e.team].name} budget used: ${Math.round(n)}%`})]})},e.team)})})]})}),(0,Y.jsx)(Ue,{theme:`shadow`,as:`section`,"aria-labelledby":`${c}-paid`,children:(0,Y.jsxs)(M,{gap:`xs`,children:[(0,Y.jsxs)(M,{direction:`row`,gap:`sm`,justify:`between`,align:`center`,children:[(0,Y.jsxs)(M,{gap:`3xs`,children:[(0,Y.jsx)(V,{level:2,id:`${c}-paid`,textStyle:`Body/Base/Bold`,children:`Reimbursed`}),(0,Y.jsx)(j,{textStyle:`Body/Small/Regular`,tone:`light`,children:`${Q(Ku(ge.map(e=>e.amount)))} in ${I.name}`})]}),Be(`Open reimbursed claims`,()=>Ne(`reimbursed`))]}),ge.length?(0,Y.jsx)(q,{"aria-labelledby":`${c}-paid`,children:ge.slice(0,5).map(e=>(0,Y.jsx)(s,{title:sl[e.person].name,caption:e.title,value:Q(e.amount,{cents:!1}),leading:(0,Y.jsx)(L,{size:`md`,...ul(sl[e.person]),alt:``}),onClick:()=>Ae(e.id)},e.id))}):(0,Y.jsx)(oe,{title:`No payouts yet`,headingLevel:3,size:`sm`,icon:`icon-coins-hand-line`,children:`Claims paid in this period show up here.`})]})})]})]}),(0,Y.jsxs)(M,{gap:`md`,children:[(0,Y.jsxs)(M,{direction:`row`,gap:`sm`,justify:`between`,align:`center`,wrap:!0,children:[(0,Y.jsx)(V,{level:2,textStyle:`Heading/4`,id:c,children:`Recent claims`}),(0,Y.jsxs)(M,{direction:`row`,gap:`xs`,align:`center`,wrap:!r,role:`group`,"aria-label":`Filter claims`,style:r?{overflowX:`auto`}:void 0,children:[et(`status`),et(`team`),b.length>0&&S.length>0?(0,Y.jsx)(f,{level:`tertiary`,onClick:Oe,children:`Clear all`}):null]})]}),r?De.length?(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsxs)(j,{textStyle:`Body/Small/Regular`,tone:`base`,children:[W(De.length,`claim`),` · `,Q(Ku(De.map(e=>e.amount)))]}),(0,Y.jsx)(q,{"aria-labelledby":c,children:De.map(e=>{let t=Ol[e.category];return(0,Y.jsx)(s,{title:e.title,selected:e.id===O,onClick:()=>Ae(e.id),caption:`${sl[e.person].name}${e.submitted?` · ${Z(e.submitted,{year:!1})}`:``}`,leading:(0,Y.jsx)(_e,{icon:t.icon,theme:t.theme,background:`subtle`,size:`md`}),trailing:(0,Y.jsxs)(M,{gap:`2xs`,align:`end`,children:[(0,Y.jsx)(j,{as:`span`,textStyle:`Body/Base/Bold`,children:Q(e.amount)}),(0,Y.jsx)(Ve,{size:`sm`,theme:jl[e.status],background:`subtle`,children:e.status})]})},e.id)})})]}):rt:(0,Y.jsx)(o,{"aria-labelledby":c,rows:De,getRowId:e=>e.id,sort:T,onSortChange:E,currentRowId:O,onRowClick:e=>Ae(e.id),empty:rt,columns:[{id:`claim`,header:`Claim`,cell:e=>{let t=Ol[e.category];return(0,Y.jsx)(fe,{bold:!0,media:(0,Y.jsx)(_e,{icon:t.icon,theme:t.theme,background:`subtle`,size:`sm`}),caption:e.merchant,children:e.title})}},{id:`person`,header:`Person`,width:`184px`,cell:e=>{let t=sl[e.person];return(0,Y.jsx)(fe,{bold:!1,media:(0,Y.jsx)(L,{size:`sm`,...ul(t),alt:``}),caption:il[t.team].name,children:t.name})}},{id:`submitted`,header:`Submitted`,width:`136px`,sortable:!0,cell:e=>(0,Y.jsx)(g,{children:e.submitted?Z(e.submitted):``})},{id:`amount`,header:`Amount`,width:`120px`,align:`right`,sortable:!0,cell:e=>(0,Y.jsx)(g,{children:Q(e.amount)})},{id:`status`,header:`Status`,width:`128px`,cell:e=>(0,Y.jsx)(te,{children:(0,Y.jsx)(Ve,{theme:jl[e.status],background:`subtle`,children:e.status})})}]})]})]}),(0,Y.jsx)(ie,{open:P===`period`,onOpenChange:e=>{e||F(null)},title:`Period`,children:(0,Y.jsx)(q,{"aria-label":`Period`,children:Uu.map(e=>(0,Y.jsx)(s,{title:e.label,caption:Zc(e.start,e.end),selected:e.id===u,trailing:e.id===u?nt:void 0,onClick:()=>{d(e.id),F(null)}},e.id))})}),(0,Y.jsx)(ie,{open:tt!==null,onOpenChange:e=>{e||F(null)},title:tt?.label??`Filter`,primaryAction:{label:`Show ${W(De.length,`claim`)}`},children:tt?(0,Y.jsx)(q,{"aria-label":tt.label,children:tt.options.map(e=>{let t=tt.picked.includes(e.id);return(0,Y.jsx)(s,{title:e.label,leading:e.leading,selected:t,trailing:t?nt:void 0,onClick:()=>tt.setPicked(Ze(tt.picked,e.id))},e.id)})}):null}),(0,Y.jsxs)(Me,{open:ce,onOpenChange:le,title:`New expense`,description:`${$u.name} gets it for approval.`,onSubmit:Ke.handleSubmit,primaryAction:{label:`Submit expense`},secondaryAction:{label:`Cancel`},children:[(0,Y.jsx)(p,{label:`Description`,placeholder:`Taxi to the client workshop`,autoComplete:`off`,"data-autofocus":``,...Ke.field(`title`)}),(0,Y.jsx)(p,{label:`Merchant`,placeholder:`Grab`,autoComplete:`off`,...Ke.field(`merchant`)}),(0,Y.jsxs)(H,{columns:{mobile:1,desktop:2},gap:`md`,align:`start`,children:[(0,Y.jsx)(p,{label:`Amount`,inputMode:`decimal`,leading:`icon-currency-dollar-line`,placeholder:`42.50`,autoComplete:`off`,...Ke.field(`amount`)}),(0,Y.jsx)(n,{label:`Date`,...Ke.dateField(`spent`)})]}),(0,Y.jsx)(ee,{label:`Category`,placeholder:`Choose a category`,options:kl.map(e=>({label:e.name,value:e.id})),helpText:Xe?.limit?`Up to ${Q(Xe.limit,{cents:!1})} per expense`:void 0,...Ke.selectField(`category`)}),(0,Y.jsx)(xe,{label:`Receipt`,accept:`image/jpeg,image/png,application/pdf`,caption:`JPG, PNG or PDF, up to 10 MB`,thumbnail:`file`,files:N?[N]:[],onFilesAdd:Ye,error:Ke.fieldError(`receipt`),onRemove:()=>{ue(null),Ke.setValue(`receipt`,``,{touch:!0})}})]})]})}var fd=`/**
 * Template: HR · Expenses › Overview. The studio's spend for a finance lead or an approver:
 * - A period filter (this month, last month, this quarter) that drives the figures and the highlighted chart bar.
 * - The overview in staggered columns, one form per question: the period's spend (or one big category's) over its months; how
 *   much of the quarter each team used; the claims that wait for a decision, the page's one Solid card, whose button filters
 *   the table; who was reimbursed; the budget left; and the split by category. The chevrons open the exact figures in a Side
 *   Panel.
 * - Recent claims with Status and Team filters; a row opens the claim in a Side Panel, where the approver approves or
 *   rejects it (Undo in the Toast). On a phone the claims become a List and the chips open Bottom Sheets.
 * - New expense opens a validated ModalForm; Export confirms with a Toast.
 *
 * Copy it with ./HrShell, ./data and ./assets into your app and replace the sample data. Render it inside your app's
 * <ZenProvider>. Uses only @zen-ds/react components, no custom CSS.
 */
import { useId, useMemo, useState } from "react";
import {
  Avatar,
  Badge,
  BottomSheet,
  Button,
  Card,
  Chip,
  DateField,
  DescriptionList,
  DockIcon,
  EmptyState,
  FileIcon,
  FileUpload,
  Grid,
  Heading,
  Icon,
  IconButton,
  InlineMessage,
  InputField,
  List,
  ListItem,
  Metric,
  ModalForm,
  ProgressBar,
  SelectField,
  SidePanel,
  Stack,
  StackBarChart,
  Table,
  TableBadges,
  TableMedia,
  TableText,
  Text,
  fileIconFormatOf,
  plural,
  useFormState,
  useToast,
  useZen,
  type IconName,
  type TableSort,
  type UploaderFile,
  BarChart,
  DonutChart,
  MetricTrend,
  Segmented,
} from "@zen-ds/react";
import { HrShell, hrModules, type HrNavigate } from "./HrShell";
import {
  avatarOf,
  claimStatuses,
  claimStatusTheme,
  currentUser,
  expenseCategories,
  expenseCategoryList,
  expenseClaims,
  formatDate,
  formatMoney,
  formatRange,
  formatRelative,
  monthlySpend,
  now,
  people,
  teamBudgets,
  teamList,
  teams,
  toDate,
  toIsoDay,
  today,
  type ExpenseCategoryId,
  type ExpenseClaim,
  type Quarter,
} from "./data";

/* ── Periods, measured from today: this month, last month and this quarter, each with the one before it ──────── */
type PeriodId = "this-month" | "last-month" | "this-quarter";
interface Period { id: PeriodId; label: string; name: string; previousName: string; months: string[]; previous: string[]; start: string; end: string }
const day = toDate(today);
const monthStart = (offset: number) => new Date(day.getFullYear(), day.getMonth() + offset, 1);
const monthEnd = (offset: number) => new Date(day.getFullYear(), day.getMonth() + offset + 1, 0);
const monthsFrom = (offset: number, count: number) => Array.from({ length: count }, (_, index) => toIsoDay(monthStart(offset + index)).slice(0, 7));
const monthName = (offset: number, year = false) => monthStart(offset).toLocaleString("en-US", year ? { month: "long", year: "numeric" } : { month: "long" });
const quarterOf = (date: Date) => \`Q\${Math.floor(date.getMonth() / 3) + 1} \${date.getFullYear()}\` as Quarter;
/** Months back from this month to the first month of its quarter (0, -1 or -2). */
const quarterOffset = -(day.getMonth() % 3);
const periods: Record<PeriodId, Period> = {
  "this-month": { id: "this-month", label: "This month", name: monthName(0, true), previousName: monthName(-1), months: monthsFrom(0, 1), previous: monthsFrom(-1, 1), start: toIsoDay(monthStart(0)), end: toIsoDay(monthEnd(0)) },
  "last-month": { id: "last-month", label: "Last month", name: monthName(-1, true), previousName: monthName(-2), months: monthsFrom(-1, 1), previous: monthsFrom(-2, 1), start: toIsoDay(monthStart(-1)), end: toIsoDay(monthEnd(-1)) },
  "this-quarter": { id: "this-quarter", label: "This quarter", name: quarterOf(day), previousName: quarterOf(monthStart(quarterOffset - 3)).split(" ")[0], months: monthsFrom(quarterOffset, 3), previous: monthsFrom(quarterOffset - 3, 3), start: toIsoDay(monthStart(quarterOffset)), end: toIsoDay(monthEnd(quarterOffset + 2)) },
};
const periodList = Object.values(periods);

/* ── Spend and budgets ───────────────────────────────────────────────────────────────────────────────────────── */
const monthTotal = (month: (typeof monthlySpend)[number]) => expenseCategoryList.reduce((sum, category) => sum + month.spend[category.id], 0);
const spendIn = (months: string[]) => monthlySpend.filter((month) => months.includes(month.month));
const sumOf = (values: number[]) => values.reduce((sum, value) => sum + value, 0);
/** Budgets are set per team and quarter; the team table shows this quarter's. */
const quarter = quarterOf(day);
const quarterBudgets = teamBudgets.filter((budget) => budget.quarter === quarter);
/** A quarter's budget as it stood on a day: its teams' budgets less the spend of its months up to that day. */
function budgetOn(end: string) {
  const name = quarterOf(toDate(end));
  const budget = sumOf(teamBudgets.filter((item) => item.quarter === name).map((item) => item.budget));
  const spent = sumOf(monthlySpend.filter((month) => quarterOf(toDate(\`\${month.month}-01\`)) === name && month.month <= end.slice(0, 7)).map(monthTotal));
  return { quarter: name, budget, spent, left: budget - spent, used: budget ? (spent / budget) * 100 : 0 };
}
/** The two biggest categories over the months shown, for the trend's range switch (labels stay whole on a phone). */
const topCategories = [...expenseCategoryList].sort((a, b) => sumOf(monthlySpend.map((month) => month.spend[b.id])) - sumOf(monthlySpend.map((month) => month.spend[a.id]))).slice(0, 2);
const trendRanges = [{ id: "all", label: "All" }, ...topCategories.map((category) => ({ id: category.id, label: category.name }))];
const shownMonths = \`\${monthlySpend[0].label} – \${monthlySpend[monthlySpend.length - 1].label} \${day.getFullYear()}\`;
/** Chart axes and tooltips round from $1,000 up ("$23.4K"); the Side Panels show the exact figures. */
const chartMoney = (value: number) => formatMoney(value, { compact: true, cents: false });

/* ── Claims: submitted ones only (drafts stay with their author); the signed-in person approves their team's ─── */
const approver = people[currentUser.manager ?? currentUser.id];
const lastClaimNumber = Math.max(...expenseClaims.map((claim) => Number(claim.id.replace("EXP-", ""))));
type FilterOption = { id: string; label: string; leading?: IconName };
const statusOptions: FilterOption[] = claimStatuses.filter((status) => status !== "Draft").map((status) => ({ id: status, label: status }));
const teamOptions: FilterOption[] = teamList.map((team) => ({ id: team.id, label: team.name, leading: team.icon }));
const sorters: Record<string, (a: ExpenseClaim, b: ExpenseClaim) => number> = {
  submitted: (a, b) => (a.submitted ?? "").localeCompare(b.submitted ?? ""),
  amount: (a, b) => a.amount - b.amount,
};

/* ── New expense form: DateField speaks MM/DD/YYYY, the data ISO days; amounts are typed as text ─────────────── */
type ExpenseValues = { title: string; merchant: string; amount: string; category: string; spent: string; receipt: string };
const pad = (value: number) => String(value).padStart(2, "0");
const toFieldDate = (iso: string) => { const date = toDate(iso); return \`\${pad(date.getMonth() + 1)}/\${pad(date.getDate())}/\${date.getFullYear()}\`; };
const fromFieldDate = (text: string) => {
  const match = /^(\\d{1,2})\\/(\\d{1,2})\\/(\\d{4})$/.exec(text.trim());
  if (!match) return null;
  const date = new Date(Number(match[3]), Number(match[1]) - 1, Number(match[2]));
  return date.getMonth() === Number(match[1]) - 1 ? toIsoDay(date) : null;
};
const parseAmount = (text: string) => { const clean = text.replace(/[$,\\s]/g, ""); return /^\\d+(\\.\\d{1,2})?$/.test(clean) ? Number(clean) : Number.NaN; };
const fileSize = (bytes: number) => (bytes < 1_000_000 ? \`\${Math.max(1, Math.round(bytes / 1000))} KB\` : \`\${(bytes / 1_000_000).toFixed(1)} MB\`);
const maxReceiptBytes = 10_000_000;
const blankExpense: ExpenseValues = { title: "", merchant: "", amount: "", category: "", spent: toFieldDate(today), receipt: "" };

/** The exact figures behind a rounded total, shown in a small Side Panel (they follow the period while it is open). */
type ReportId = "spend" | "budget" | "reimbursed" | "months";
type Report = { title: string; description: string; items: Array<{ id: string; term: string; description: string; emphasis?: boolean }> };

export function HrExpenseOverviewTemplate() {
  const { toast, dismiss } = useToast();
  const phone = useZen()?.breakpoint === "mobile";
  const budgetsTitle = useId();
  const claimsTitle = useId();
  const [periodId, setPeriodId] = useState<PeriodId>("this-month");
  const [trend, setTrend] = useState("all");
  const [claims, setClaims] = useState(() => expenseClaims.filter((claim) => claim.status !== "Draft"));
  const [statusFilter, setStatusFilter] = useState<string[]>([]);
  const [teamFilter, setTeamFilter] = useState<string[]>([]);
  const [sort, setSort] = useState<TableSort | null>({ columnId: "submitted", direction: "desc" });
  const [openId, setOpenId] = useState<string | null>(null);
  const [reportId, setReportId] = useState<ReportId | null>(null);
  const [creating, setCreating] = useState(false);
  const [receiptFile, setReceiptFile] = useState<UploaderFile | null>(null);
  // Phones pick the period and the filters in Bottom Sheets.
  const [sheet, setSheet] = useState<"period" | "status" | "team" | null>(null);

  /* ── Totals for the period ── */
  const period = periods[periodId];
  const months = spendIn(period.months);
  const spend = sumOf(months.map(monthTotal));
  const previousSpend = sumOf(spendIn(period.previous).map(monthTotal));
  const budget = budgetOn(period.end);
  const waiting = claims.filter((claim) => claim.status === "Submitted");
  const reimbursed = claims.filter((claim) => claim.paid && claim.paid >= period.start && claim.paid <= period.end);
  /** The hero: every category, or one of the two biggest, in one figure with the months behind it. */
  const spendOf = (month: (typeof monthlySpend)[number]) => (trend === "all" ? monthTotal(month) : month.spend[trend as ExpenseCategoryId]);
  const heroSpend = sumOf(months.map(spendOf));
  const heroBefore = sumOf(spendIn(period.previous).map(spendOf));
  const change = heroBefore ? Math.round(((heroSpend - heroBefore) / heroBefore) * 100) : 0;
  /** The split: the four biggest categories of the period and the rest as Other. */
  const byCategory = expenseCategoryList.map((category) => ({ id: category.id as string, label: category.name, value: sumOf(months.map((month) => month.spend[category.id])) })).sort((a, b) => b.value - a.value);
  const split = [...byCategory.slice(0, 4), { id: "other", label: "Other", value: sumOf(byCategory.slice(4).map((item) => item.value)) }];
  const activeMonth = monthlySpend.findIndex((month) => month.month === period.months[period.months.length - 1]);

  const shown = useMemo(() => {
    const list = claims.filter((claim) => (!statusFilter.length || statusFilter.includes(claim.status)) && (!teamFilter.length || teamFilter.includes(people[claim.person].team)));
    if (!sort) return list;
    const direction = sort.direction === "asc" ? 1 : -1;
    return [...list].sort((a, b) => sorters[sort.columnId](a, b) * direction);
  }, [claims, statusFilter, teamFilter, sort]);
  const opened = claims.find((claim) => claim.id === openId) ?? null;
  const clearFilters = () => { setStatusFilter([]); setTeamFilter([]); };

  const navigate: HrNavigate = (target) => {
    if (target.module === "expenses" && target.page === "overviews") return;
    if (target.module === "home") { toast({ title: "Home isn't part of this demo" }); return; }
    const { title, sections } = hrModules[target.module];
    const pages = sections.flatMap((section) => section.items.flatMap((item) => [item, ...(item.children ?? [])]));
    const page = pages.find((item) => item.id === (target.page ?? pages[0]?.id));
    toast({ title: \`\${page?.label ?? title} isn't part of this demo\` });
  };

  /* ── Side Panels: one claim, or the figures behind a total ── */
  const openClaim = (id: string) => { setReportId(null); setOpenId(id); };
  const openReport = (id: ReportId) => { setOpenId(null); setReportId(id); };
  const reports: Record<ReportId, () => Report> = {
    spend: () => ({
      title: \`Spend in \${period.name}\`,
      description: \`Compared with \${formatMoney(previousSpend)} in \${period.previousName}.\`,
      items: [
        ...expenseCategoryList.map((category) => ({ id: category.id, term: category.name, amount: sumOf(months.map((month) => month.spend[category.id])) }))
          .sort((a, b) => b.amount - a.amount).map(({ id, term, amount }) => ({ id, term, description: formatMoney(amount) })),
        { id: "total", term: "Total", description: formatMoney(spend), emphasis: true },
      ],
    }),
    budget: () => ({
      title: \`\${budget.quarter} budget\`,
      description: \`As of \${formatDate(period.end)}, across every team.\`,
      items: [
        { id: "budget", term: "Budget", description: formatMoney(budget.budget) },
        { id: "spent", term: "Spent", description: formatMoney(budget.spent) },
        { id: "left", term: "Left", description: formatMoney(budget.left), emphasis: true },
      ],
    }),
    reimbursed: () => ({
      title: \`Reimbursed in \${period.name}\`,
      description: reimbursed.length ? \`\${plural(reimbursed.length, "claim")} paid out.\` : "No claims were paid out.",
      items: [
        ...reimbursed.map((claim) => ({ id: claim.id, term: \`\${people[claim.person].name} · \${claim.title}\`, description: formatMoney(claim.amount) })),
        { id: "total", term: "Total", description: formatMoney(sumOf(reimbursed.map((claim) => claim.amount))), emphasis: true },
      ],
    }),
    months: () => ({
      title: "Spend by month",
      description: \`\${shownMonths}, every category.\`,
      items: [
        ...monthlySpend.map((month) => ({ id: month.month, term: toDate(\`\${month.month}-01\`).toLocaleString("en-US", { month: "long" }), description: formatMoney(monthTotal(month)) })),
        { id: "total", term: "Total", description: formatMoney(sumOf(monthlySpend.map(monthTotal))), emphasis: true },
      ],
    }),
  };
  /** Awaiting approval → the claims table, filtered to what waits. */
  const showWaiting = () => {
    setStatusFilter(["Submitted"]); setTeamFilter([]);
    document.getElementById(claimsTitle)?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
  };
  const waitingAmount = formatMoney(sumOf(waiting.map((claim) => claim.amount)), { compact: true });
  const budgetLeftAmount = formatMoney(budget.left, { compact: true });
  /** Who has waited longest, for the Solid card's sentence. */
  const oldest = [...waiting].sort((a, b) => (a.submitted ?? "").localeCompare(b.submitted ?? ""))[0];
  const breakdown = (label: string, onClick: () => void) => <IconButton size="sm" level="tertiary" icon="icon-chevron-right-line" aria-label={label} onClick={onClick} />;

  /* ── Approvals: each decision shows at once, closes the panel and can be undone ── */
  const update = (id: string, patch: Partial<ExpenseClaim>) => setClaims((list) => list.map((claim) => (claim.id === id ? { ...claim, ...patch } : claim)));
  const decide = (claim: ExpenseClaim, status: "Approved" | "Rejected") => {
    update(claim.id, { status, decided: now });
    setOpenId(null);
    const toastId = toast({ title: status === "Approved" ? "Claim approved" : "Claim rejected", children: \`\${people[claim.person].name} · \${formatMoney(claim.amount)}\`,
      action: { label: "Undo", onClick: () => { update(claim.id, { status: claim.status, decided: claim.decided }); dismiss(toastId); } } });
  };

  /* ── New expense: lands on top of the claims and in Awaiting approval ── */
  const expense = useFormState({
    initialValues: blankExpense,
    validate: (values) => {
      const amount = parseAmount(values.amount);
      const limit = values.category ? expenseCategories[values.category as ExpenseCategoryId].limit : undefined;
      const spent = fromFieldDate(values.spent);
      return {
        ...(values.title.trim() ? {} : { title: "Describe the expense, like Taxi to the client workshop" }),
        ...(values.merchant.trim() ? {} : { merchant: "Enter the merchant, like Grab" }),
        ...(!(amount > 0) ? { amount: "Enter the amount, like 42.50" }
          : limit && amount > limit ? { amount: \`Enter \${formatMoney(limit, { cents: false })} or less, the \${expenseCategories[values.category as ExpenseCategoryId].name} limit\` } : {}),
        ...(values.category ? {} : { category: "Choose a category" }),
        ...(!spent ? { spent: "Enter the date as MM/DD/YYYY" } : spent > today ? { spent: "Pick today or an earlier day" } : {}),
        ...(values.receipt ? {} : { receipt: "Add a photo or PDF of the receipt" }),
      };
    },
    onSubmit: (values) => {
      const id = \`EXP-\${Math.max(lastClaimNumber, ...claims.map((claim) => Number(claim.id.replace("EXP-", "")))) + 1}\`;
      const amount = parseAmount(values.amount);
      setClaims((list) => [{
        id, person: currentUser.id, title: values.title.trim(), merchant: values.merchant.trim(), category: values.category as ExpenseCategoryId,
        amount, spent: fromFieldDate(values.spent) ?? today, submitted: now, status: "Submitted", approver: approver.id, receipt: values.receipt,
      }, ...list]);
      setCreating(false);
      const toastId = toast({ title: "Expense submitted", children: \`\${formatMoney(amount)} sent to \${approver.name} for approval\`,
        action: { label: "View", onClick: () => { dismiss(toastId); openClaim(id); } } });
    },
  });
  const startExpense = () => { expense.reset(blankExpense); setReceiptFile(null); setCreating(true); };
  const addReceipt = (files: File[]) => {
    const file = files[0];
    if (!file) return;
    const problem = !/\\.(jpe?g|png|pdf)$/i.test(file.name) ? "Use a JPG, PNG or PDF file" : file.size > maxReceiptBytes ? "Choose a file under 10 MB" : undefined;
    if (problem) { setReceiptFile(null); expense.setValue("receipt", "", { touch: true }); expense.setError("receipt", problem); return; }
    setReceiptFile({ id: \`\${file.name}-\${file.lastModified}\`, name: file.name, size: fileSize(file.size), state: "uploaded" });
    expense.setValue("receipt", file.name, { touch: true });
  };
  const pickedCategory = expense.values.category ? expenseCategories[expense.values.category as ExpenseCategoryId] : undefined;

  /* ── Filters: Chip popovers on a desktop; on a phone each chip opens a Bottom Sheet with the same choices ── */
  const toggle = (list: string[], value: string) => (list.includes(value) ? list.filter((item) => item !== value) : [...list, value]);
  const filters = {
    status: { label: "Status", options: statusOptions, picked: statusFilter, setPicked: setStatusFilter },
    team: { label: "Team", options: teamOptions, picked: teamFilter, setPicked: setTeamFilter },
  };
  const filterChip = (id: keyof typeof filters) => {
    const { label, options, picked, setPicked } = filters[id];
    const shared = { variant: "advanced", size: "md", dropdown: true, selectionMode: "multiple", selected: picked.length > 0, selectionCount: picked.length, onClearSelection: () => setPicked([]) } as const;
    const chipLabel = picked.length === 1 ? options.find((option) => option.id === picked[0])?.label : label;
    return phone
      ? <Chip key={id} {...shared} aria-haspopup="dialog" aria-expanded={sheet === id} onClick={() => setSheet(id)}>{chipLabel}</Chip>
      : (
        <Chip key={id} {...shared} popoverMultiple popoverLabel={label} popoverItems={options.map((option) => ({ ...option, selected: picked.includes(option.id) }))}
          onPopoverSelect={(item) => setPicked(toggle(picked, item.id))}>{chipLabel}</Chip>
      );
  };
  const sheetFilter = sheet === "status" || sheet === "team" ? filters[sheet] : null;
  const check = <Icon name="icon-check-line" size="base" decorative />;
  const noClaims = <EmptyState title="No claims match" headingLevel={3} size="sm" icon="icon-search-medium-line" secondaryAction={{ label: "Clear filters", onClick: clearFilters }}>Try another status or team.</EmptyState>;

  const claimPanel = opened ? (() => {
    const person = people[opened.person];
    const category = expenseCategories[opened.category];
    const decider = people[opened.approver];
    const mine = opened.status === "Submitted" && opened.approver === currentUser.id;
    return (
      <SidePanel type="standard" title={opened.title} description={\`\${opened.id} · \${opened.merchant}\`} open onOpenChange={(open) => { if (!open) setOpenId(null); }}
        {...(mine ? { primaryAction: { label: "Approve claim", onClick: () => decide(opened, "Approved") }, secondaryAction: { label: "Reject claim", onClick: () => decide(opened, "Rejected") } } : {})}>
        <Stack gap="lg">
          <Stack direction="row" gap="md" justify="between" align="start">
            <Metric size="md" icon={false} label="Amount" value={formatMoney(opened.amount)} />
            <Badge theme={claimStatusTheme[opened.status]} background="subtle">{opened.status}</Badge>
          </Stack>
          {category.limit && opened.amount > category.limit
            ? <InlineMessage theme="warning" title="Over the policy limit">{\`\${category.name} claims are capped at \${formatMoney(category.limit, { cents: false })}.\`}</InlineMessage> : null}
          {opened.status === "Rejected" && opened.reply ? <InlineMessage theme="negative" title={\`Rejected by \${decider.name}\`}>{opened.reply}</InlineMessage> : null}
          <List aria-label="Submitted by">
            <ListItem title={person.name} caption={\`\${person.role} · \${teams[person.team].name}\`} leading={<Avatar size="md" {...avatarOf(person)} alt="" />} />
          </List>
          <DescriptionList divider items={[
            { id: "category", term: "Category", description: category.name },
            { id: "spent", term: "Date", description: formatDate(opened.spent) },
            { id: "submitted", term: "Submitted", description: opened.submitted ? formatRelative(opened.submitted) : "Not submitted" },
            { id: "approver", term: opened.decided ? (opened.status === "Rejected" ? "Rejected by" : "Approved by") : "Approver", description: opened.decided ? \`\${decider.name} · \${formatRelative(opened.decided)}\` : decider.name },
            ...(opened.paid ? [{ id: "paid", term: "Paid", description: formatDate(opened.paid) }] : []),
            ...(opened.note ? [{ id: "note", term: "Note", description: opened.note }] : []),
          ]} />
          {opened.receipt ? (
            <Stack gap="xs">
              <Heading level={3}>Receipt</Heading>
              <List aria-label="Receipt">
                <ListItem title={opened.receipt} caption={opened.receipt.split(".").pop()?.toUpperCase()}
                  leading={<FileIcon format={fileIconFormatOf(opened.receipt)} size="2xl" />}
                  trailing={<IconButton appearance="flat" level="primary" size="md" icon="icon-download-01-line" aria-label="Download receipt" onClick={() => toast({ title: "Receipt downloaded", children: opened.receipt })} />} />
              </List>
            </Stack>
          ) : null}
        </Stack>
      </SidePanel>
    );
  })() : null;

  const report = reportId ? reports[reportId]() : null;
  const reportPanel = report ? (
    <SidePanel type="standard" size="small" title={report.title} description={report.description} open onOpenChange={(open) => { if (!open) setReportId(null); }}>
      <Stack gap="lg">
        {reportId === "months" ? (
          <StackBarChart key={periodId} initialIndex={activeMonth} aria-label={\`Spend by category and month, \${shownMonths}\`} format={chartMoney} height={220}
            series={expenseCategoryList.map((category) => ({ id: category.id, label: category.name }))}
            data={monthlySpend.map((month) => ({ label: month.label, values: month.spend }))} />
        ) : null}
        <DescriptionList divider items={report.items} />
      </Stack>
    </SidePanel>
  ) : null;

  return (
    <HrShell module="expenses" page="overviews" onNavigate={navigate} sidePanel={claimPanel ?? reportPanel ?? undefined}
      approvals={claims.filter((claim) => claim.status === "Submitted" && claim.approver === currentUser.id).length}
      pageHeader={{ title: "Expense overview", description: "Studio spend across company cards, invoices and expense claims.",
        secondary: [{ id: "export", label: "Export", icon: "icon-download-01-line", onClick: () => toast({ title: "Overview exported", children: \`\${period.name} · CSV\` }) }],
        primary: { label: "New expense", onClick: startExpense } }}>
      <Stack gap="xl">
        {/* The period drives every figure below: it opens the page. */}
        <Stack direction="row" gap="sm" align="center" wrap>
          {phone ? (
            <Chip variant="advanced" size="md" dropdown leading="icon-calendar-line" aria-haspopup="dialog" aria-expanded={sheet === "period"} onClick={() => setSheet("period")}>{period.label}</Chip>
          ) : (
            <Chip variant="advanced" size="md" dropdown leading="icon-calendar-line" popoverLabel="Period"
              popoverItems={periodList.map((item) => ({ id: item.id, label: item.label, selected: item.id === periodId }))}
              onPopoverSelect={(item) => setPeriodId(item.id as PeriodId)}>{period.label}</Chip>
          )}
          <Text as="span" tone="base">{formatRange(period.start, period.end)}</Text>
        </Stack>

        <Stack gap="md">
          {/* Two halves, side by side from 1136px of room; the second is two columns from 536px. They follow the room, not the
              window, so an open Side Panel restacks them. The last card of a column fills it, so the feet meet. */}
          <Grid as="section" aria-label="Overview" columns="repeat(auto-fit, minmax(min(100%, 560px), 1fr))" gap="md">
            <Card theme="shadow" as="section" aria-labelledby={\`\${budgetsTitle}-spend\`}>
              <Stack gap="lg">
                <Stack gap="md">
                  <Stack direction="row" gap="sm" justify="between" align="center">
                    <Heading level={2} id={\`\${budgetsTitle}-spend\`} textStyle="Body/Base/Bold">{trend === "all" ? "Total spend" : expenseCategories[trend as ExpenseCategoryId].name}</Heading>
                    {breakdown("Open spend by month", () => openReport("months"))}
                  </Stack>
                  <Stack direction="row" gap="sm" justify="between" align="center" wrap>
                    <Stack direction="row" gap="sm" align="center" width="hug" wrap>
                      <Text as="span" textStyle="Display/1" tabularNumbers>{formatMoney(heroSpend, { compact: true })}</Text>
                      <MetricTrend trend="normal" subLabel={\`vs. \${period.previousName}\`}>{\`\${change > 0 ? "+" : change < 0 ? "−" : ""}\${Math.abs(change)}%\`}</MetricTrend>
                    </Stack>
                    <Segmented aria-label="Category" value={trend} onValueChange={setTrend} options={trendRanges} />
                  </Stack>
                </Stack>
                {/* One bar in colour: the period's last month; ←/→ move through the others. */}
                <BarChart key={\`\${periodId}-\${trend}\`} initialIndex={activeMonth} format={chartMoney} height={phone ? 200 : 260}
                  color="var(--zen-color-background-neutral-subtle-default)" activeColor="var(--zen-color-background-support-brand-solid)"
                  aria-label={\`\${trend === "all" ? "Total spend" : \`\${expenseCategories[trend as ExpenseCategoryId].name} spend\`} per month, \${shownMonths}\`}
                  data={monthlySpend.map((month) => ({ label: month.label, value: spendOf(month) }))} />
              </Stack>
            </Card>

            <Grid columns="repeat(auto-fit, minmax(min(100%, 260px), 1fr))" gap="md">
              <Stack gap="md">
                {/* The one dark card of the page: what waits for a decision. */}
                <Card theme="solid" color="neutral" as="section" aria-labelledby={\`\${claimsTitle}-waiting\`}>
                  <Stack gap="xl">
                    <Stack direction="row" gap="sm" justify="between" align="center">
                      <Heading level={2} id={\`\${claimsTitle}-waiting\`} textStyle="Body/Base/Bold">Awaiting approval</Heading>
                      <Badge theme="inverse" leadingIcon={false}>{plural(waiting.length, "claim")}</Badge>
                    </Stack>
                    <Stack gap="2xs">
                      <Text as="span" textStyle="Heading/1" tabularNumbers>{waitingAmount}</Text>
                      <Text textStyle="Body/Small/Regular" tone="light">{oldest ? \`\${people[oldest.person].name} has waited longest, since \${formatDate(oldest.submitted ?? oldest.spent, { year: false })}.\` : "Every claim has an answer."}</Text>
                    </Stack>
                    {oldest ? <Button level="tertiary" onClick={showWaiting}>Review claims</Button> : null}
                  </Stack>
                </Card>
                <Grid columns={1} height="fill">
                  <Card theme="shadow" as="section" aria-labelledby={\`\${budgetsTitle}-left\`}>
                    <Stack gap="md">
                      <Stack direction="row" gap="sm" justify="between" align="center">
                        <Heading level={2} id={\`\${budgetsTitle}-left\`} textStyle="Body/Base/Bold">{\`\${budget.quarter.split(" ")[0]} budget left\`}</Heading>
                        {breakdown(\`Open the \${budget.quarter} budget\`, () => openReport("budget"))}
                      </Stack>
                      <Stack gap="xs">
                        <Text as="span" textStyle="Heading/1" tabularNumbers>{budgetLeftAmount}</Text>
                        {/* Warning from 75% used and Negative from 90%. */}
                        <ProgressBar theme="status" scale="quota" value={budget.used} label={\`\${Math.round(budget.used)}% used\`} aria-label={\`\${budget.quarter} budget used\`} />
                      </Stack>
                    </Stack>
                  </Card>
                </Grid>
              </Stack>

              <Card theme="shadow" as="section" aria-labelledby={\`\${budgetsTitle}-split\`}>
                <Stack gap="md">
                  <Stack direction="row" gap="sm" justify="between" align="center">
                    <Heading level={2} id={\`\${budgetsTitle}-split\`} textStyle="Body/Base/Bold">By category</Heading>
                    {breakdown("Open spend by category", () => openReport("spend"))}
                  </Stack>
                  <DonutChart key={periodId} size="medium" value={\`\${Math.round((split[0].value / spend) * 100)}%\`} label={split[0].label} format={chartMoney}
                    aria-label={\`Spend by category, \${period.name}\`} data={split} />
                </Stack>
              </Card>
            </Grid>
          </Grid>

          {/* The second row breaks at another edge than the first: two thirds and one. */}
          <Grid columns={{ mobile: 1, tablet: 1, desktop: "minmax(0, 2fr) minmax(280px, 1fr)" }} gap="md">
            {/* Each team's budget: what it spent, what is left, and the share used (Warning from 75%, Negative from 90%). */}
            <Card theme="shadow" as="section" aria-labelledby={budgetsTitle}>
              <Stack gap="xs">
                <Stack gap="3xs">
                  <Heading level={2} textStyle="Body/Base/Bold" id={budgetsTitle}>Team budgets</Heading>
                  <Text textStyle="Body/Small/Regular" tone="light">{\`\${quarter} · \${formatRange(periods["this-quarter"].start, periods["this-quarter"].end)}\`}</Text>
                </Stack>
                <List aria-labelledby={budgetsTitle}>
                  {quarterBudgets.map((row) => {
                    const left = row.budget - row.spent;
                    const used = (row.spent / row.budget) * 100;
                    const usedPercent = \`\${Math.round(used)}%\`;
                    return (
                      <ListItem key={row.team} title={teams[row.team].name} leading={<DockIcon icon={teams[row.team].icon} theme="neutral" background="solid" size="lg" />}
                        trailing={(
                          <Stack gap="3xs" align="end" minWidth={88}>
                            <Text as="span" textStyle="Heading/4" tabularNumbers>{usedPercent}</Text>
                            <Text as="span" textStyle="Body/Small/Regular" tone="light">{\`\${formatMoney(Math.abs(left), { compact: true, cents: false })} \${left < 0 ? "over" : "left"}\`}</Text>
                          </Stack>
                        )}>
                        <Stack gap="xs">
                          <Stack direction="row" gap="2xs" align="center" wrap>
                            <Text as="span" textStyle="Body/Base/Bold">{teams[row.team].name}</Text>
                            <Text as="span" textStyle="Body/Small/Regular" tone="light">{\`\${formatMoney(row.spent, { cents: false })} of \${formatMoney(row.budget, { cents: false })}\`}</Text>
                          </Stack>
                          <ProgressBar theme="status" scale="quota" value={Math.min(used, 100)} aria-label={\`\${teams[row.team].name} budget used: \${Math.round(used)}%\`} />
                        </Stack>
                      </ListItem>
                    );
                  })}
                </List>
              </Stack>
            </Card>

            <Card theme="shadow" as="section" aria-labelledby={\`\${claimsTitle}-paid\`}>
              <Stack gap="xs">
                <Stack direction="row" gap="sm" justify="between" align="center">
                  <Stack gap="3xs">
                    <Heading level={2} id={\`\${claimsTitle}-paid\`} textStyle="Body/Base/Bold">Reimbursed</Heading>
                    <Text textStyle="Body/Small/Regular" tone="light">{\`\${formatMoney(sumOf(reimbursed.map((claim) => claim.amount)))} in \${period.name}\`}</Text>
                  </Stack>
                  {breakdown("Open reimbursed claims", () => openReport("reimbursed"))}
                </Stack>
                {reimbursed.length ? (
                  <List aria-labelledby={\`\${claimsTitle}-paid\`}>
                    {reimbursed.slice(0, 5).map((claim) => (
                      <ListItem key={claim.id} title={people[claim.person].name} caption={claim.title} value={formatMoney(claim.amount, { cents: false })}
                        leading={<Avatar size="md" {...avatarOf(people[claim.person])} alt="" />} onClick={() => openClaim(claim.id)} />
                    ))}
                  </List>
                ) : <EmptyState title="No payouts yet" headingLevel={3} size="sm" icon="icon-coins-hand-line">Claims paid in this period show up here.</EmptyState>}
              </Stack>
            </Card>
          </Grid>
        </Stack>

        <Stack gap="md">
          <Stack direction="row" gap="sm" justify="between" align="center" wrap>
            <Heading level={2} textStyle="Heading/4" id={claimsTitle}>Recent claims</Heading>
            {/* On a phone the chips stay on one row that scrolls sideways. */}
            <Stack direction="row" gap="xs" align="center" wrap={!phone} role="group" aria-label="Filter claims" style={phone ? { overflowX: "auto" } : undefined}>
              {filterChip("status")}
              {filterChip("team")}
              {statusFilter.length > 0 && teamFilter.length > 0 ? <Button level="tertiary" onClick={clearFilters}>Clear all</Button> : null}
            </Stack>
          </Stack>
          {phone ? (
            // A phone lists the same claims: who and when in the caption, the amount and status at the end.
            shown.length ? (
              <>
                <Text textStyle="Body/Small/Regular" tone="base">{plural(shown.length, "claim")} · {formatMoney(sumOf(shown.map((claim) => claim.amount)))}</Text>
                <List aria-labelledby={claimsTitle}>
                  {shown.map((claim) => {
                    const category = expenseCategories[claim.category];
                    return (
                      <ListItem key={claim.id} title={claim.title} selected={claim.id === openId} onClick={() => openClaim(claim.id)}
                        caption={\`\${people[claim.person].name}\${claim.submitted ? \` · \${formatDate(claim.submitted, { year: false })}\` : ""}\`}
                        leading={<DockIcon icon={category.icon} theme={category.theme} background="subtle" size="md" />}
                        trailing={(
                          <Stack gap="2xs" align="end">
                            <Text as="span" textStyle="Body/Base/Bold">{formatMoney(claim.amount)}</Text>
                            <Badge size="sm" theme={claimStatusTheme[claim.status]} background="subtle">{claim.status}</Badge>
                          </Stack>
                        )} />
                    );
                  })}
                </List>
              </>
            ) : noClaims
          ) : (
            // The opened claim's row stays selected while its panel is open.
            <Table aria-labelledby={claimsTitle} rows={shown} getRowId={(row) => row.id} sort={sort} onSortChange={setSort} currentRowId={openId} onRowClick={(row) => openClaim(row.id)}
              empty={noClaims}
              columns={[
                { id: "claim", header: "Claim", cell: (row) => {
                  const category = expenseCategories[row.category];
                  return <TableMedia bold media={<DockIcon icon={category.icon} theme={category.theme} background="subtle" size="sm" />} caption={row.merchant}>{row.title}</TableMedia>;
                } },
                { id: "person", header: "Person", width: "184px", cell: (row) => {
                  const person = people[row.person];
                  return <TableMedia bold={false} media={<Avatar size="sm" {...avatarOf(person)} alt="" />} caption={teams[person.team].name}>{person.name}</TableMedia>;
                } },
                { id: "submitted", header: "Submitted", width: "136px", sortable: true, cell: (row) => <TableText>{row.submitted ? formatDate(row.submitted) : ""}</TableText> },
                { id: "amount", header: "Amount", width: "120px", align: "right", sortable: true, cell: (row) => <TableText>{formatMoney(row.amount)}</TableText> },
                { id: "status", header: "Status", width: "128px", cell: (row) => <TableBadges><Badge theme={claimStatusTheme[row.status]} background="subtle">{row.status}</Badge></TableBadges> },
              ]} />
          )}
        </Stack>
      </Stack>

      {/* Phone choices: the period is one choice and closes its sheet; a filter keeps it open until Show. */}
      <BottomSheet open={sheet === "period"} onOpenChange={(open) => { if (!open) setSheet(null); }} title="Period">
        <List aria-label="Period">
          {periodList.map((item) => (
            <ListItem key={item.id} title={item.label} caption={formatRange(item.start, item.end)} selected={item.id === periodId} trailing={item.id === periodId ? check : undefined}
              onClick={() => { setPeriodId(item.id); setSheet(null); }} />
          ))}
        </List>
      </BottomSheet>
      <BottomSheet open={sheetFilter !== null} onOpenChange={(open) => { if (!open) setSheet(null); }} title={sheetFilter?.label ?? "Filter"}
        primaryAction={{ label: \`Show \${plural(shown.length, "claim")}\` }}>
        {sheetFilter ? (
          <List aria-label={sheetFilter.label}>
            {sheetFilter.options.map((option) => {
              const selected = sheetFilter.picked.includes(option.id);
              return <ListItem key={option.id} title={option.label} leading={option.leading} selected={selected} trailing={selected ? check : undefined} onClick={() => sheetFilter.setPicked(toggle(sheetFilter.picked, option.id))} />;
            })}
          </List>
        ) : null}
      </BottomSheet>

      <ModalForm open={creating} onOpenChange={setCreating} title="New expense" description={\`\${approver.name} gets it for approval.\`}
        onSubmit={expense.handleSubmit} primaryAction={{ label: "Submit expense" }} secondaryAction={{ label: "Cancel" }}>
        <InputField label="Description" placeholder="Taxi to the client workshop" autoComplete="off" data-autofocus="" {...expense.field("title")} />
        <InputField label="Merchant" placeholder="Grab" autoComplete="off" {...expense.field("merchant")} />
        <Grid columns={{ mobile: 1, desktop: 2 }} gap="md" align="start">
          <InputField label="Amount" inputMode="decimal" leading="icon-currency-dollar-line" placeholder="42.50" autoComplete="off" {...expense.field("amount")} />
          <DateField label="Date" {...expense.dateField("spent")} />
        </Grid>
        <SelectField label="Category" placeholder="Choose a category" options={expenseCategoryList.map((category) => ({ label: category.name, value: category.id }))}
          helpText={pickedCategory?.limit ? \`Up to \${formatMoney(pickedCategory.limit, { cents: false })} per expense\` : undefined} {...expense.selectField("category")} />
        <FileUpload label="Receipt" accept="image/jpeg,image/png,application/pdf" caption="JPG, PNG or PDF, up to 10 MB" thumbnail="file"
          files={receiptFile ? [receiptFile] : []} onFilesAdd={addReceipt} error={expense.fieldError("receipt")}
          onRemove={() => { setReceiptFile(null); expense.setValue("receipt", "", { touch: true }); }} />
      </ModalForm>
    </HrShell>
  );
}
`,pd=Ml.filter(e=>e.person===ll.id),md=sl[ll.manager??ll.id],hd=(()=>{let e=Kc(Vc);return qc(new Date(e.getFullYear(),Math.floor(e.getMonth()/3)*3,1))})(),gd=e=>Number(e.id.replace(`EXP-`,``)),_d=Math.max(...Ml.map(gd)),vd=[{status:`Submitted`,label:`Submitted`},{status:`Approved`,label:`Approved`},{status:`Paid`,label:`Paid this quarter`}],yd=Al.map(e=>({id:e,label:e})),bd=kl.map(e=>({id:e.id,label:e.name,leading:e.icon})),xd={spent:(e,t)=>e.spent.localeCompare(t.spent),amount:(e,t)=>e.amount-t.amount},Sd={columnId:`spent`,direction:`desc`},Cd=[{id:`spent-desc`,label:`Newest first`,sort:Sd},{id:`spent-asc`,label:`Oldest first`,sort:{columnId:`spent`,direction:`asc`}},{id:`amount-desc`,label:`Highest amount`,sort:{columnId:`amount`,direction:`desc`}},{id:`amount-asc`,label:`Lowest amount`,sort:{columnId:`amount`,direction:`asc`}}],wd=e=>String(e).padStart(2,`0`),Td=e=>{let t=Kc(e);return`${wd(t.getMonth()+1)}/${wd(t.getDate())}/${t.getFullYear()}`},Ed=e=>{let t=/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(e.trim());if(!t)return null;let n=new Date(Number(t[3]),Number(t[1])-1,Number(t[2]));return n.getMonth()===Number(t[1])-1?qc(n):null},Dd=e=>{let t=e.replace(/[$,\s]/g,``);return/^\d+(\.\d{1,2})?$/.test(t)?Number(t):NaN},Od=e=>e<1e6?`${Math.max(1,Math.round(e/1e3))} KB`:`${(e/1e6).toFixed(1)} MB`,kd=1e7,Ad={title:``,merchant:``,amount:``,category:``,spent:Td(Vc),note:``,receipt:``},jd=e=>({title:e.title,merchant:e.merchant,amount:e.amount.toFixed(2),category:e.category,spent:Td(e.spent),note:e.note??``,receipt:e.receipt??``});function Md(e){let t={id:`submitted`,title:`Submitted`,caption:e.submitted?Qc(e.submitted):`Not submitted yet`},n=e.decided?`${md.name} · ${Qc(e.decided)}`:void 0;return e.status===`Rejected`?{steps:[t,{id:`rejected`,title:`Rejected`,caption:n,error:!0}],current:1}:{steps:[t,{id:`approved`,title:`Approved`,caption:n??(e.status===`Submitted`?`Waiting for ${md.name}`:md.name)},{id:`paid`,title:`Paid`,caption:e.paid?Z(e.paid):`With the next payout`}],current:{Draft:0,Submitted:1,Approved:2,Paid:3}[e.status]}}function Nd(){let{toast:e,dismiss:t}=re(),r=we()?.breakpoint===`mobile`,[a,c]=(0,J.useState)(pd),[u,d]=(0,J.useState)(``),[m,h]=(0,J.useState)([]),[_,v]=(0,J.useState)([]),[y,b]=(0,J.useState)(Sd),[x,S]=(0,J.useState)(null),[C,w]=(0,J.useState)(null),[T,E]=(0,J.useState)(null),[D,O]=(0,J.useState)(null),[k,ae]=(0,J.useState)({}),A=(0,J.useMemo)(()=>{let e=u.trim().toLowerCase(),t=a.filter(t=>(!e||[t.title,t.merchant,t.id,Ol[t.category].name].some(t=>t.toLowerCase().includes(e)))&&(!m.length||m.includes(t.status))&&(!_.length||_.includes(t.category)));if(!y)return t;let n=y.direction===`asc`?1:-1;return[...t].sort((e,t)=>xd[y.columnId](e,t)*n)},[a,u,m,_,y]),se=vd.map(e=>{let t=a.filter(t=>t.status===e.status&&(e.status!==`Paid`||(t.paid??``)>=hd));return{...e,count:t.length,sum:t.reduce((e,t)=>e+t.amount,0)}}),ce=se.filter(e=>e.status!==`Paid`).reduce((e,t)=>e+t.sum,0),le=a.find(e=>e.status===`Rejected`)??a.find(e=>e.status===`Draft`),N=a.find(e=>e.id===C)??null,ue=+!!u.trim()+ +!!m.length+ +!!_.length,P=()=>{d(``),h([]),v([])},I=Cd.find(e=>e.sort.columnId===y?.columnId&&e.sort.direction===y?.direction)??Cd[0],pe=t=>{if(t.module===`expenses`&&t.page===`my-expenses`)return;if(t.module===`home`){e({title:`Home isn't part of this demo`});return}let{title:n,sections:r}=nu[t.module],i=r.flatMap(e=>e.items.flatMap(e=>[e,...e.children??[]])),a=i.find(e=>e.id===(t.page??i[0]?.id));e({title:`${a?.label??n} isn't part of this demo`})},L=(e,t)=>c(n=>n.map(n=>n.id===e?{...n,...t}:n)),me=(n,r,i)=>{let a=e({title:n,children:r,action:{label:`Undo`,onClick:()=>{i(),t(a)}}})},R=e=>{L(e.id,{status:`Submitted`,submitted:Hc}),w(null),me(`Expense submitted`,`Sent to ${md.name} for approval`,()=>L(e.id,{status:e.status,submitted:e.submitted}))},z=e=>{L(e.id,{status:`Draft`,submitted:void 0}),w(null),me(`Expense withdrawn`,`${e.id} is a draft again`,()=>L(e.id,{status:e.status,submitted:e.submitted}))},he=e=>{let t=a.findIndex(t=>t.id===e.id);c(t=>t.filter(t=>t.id!==e.id)),w(null),me(`Draft deleted`,e.title,()=>c(n=>[...n.slice(0,t),e,...n.slice(t)]))},B=de({initialValues:Ad,validate:e=>{let t=Dd(e.amount),n=e.category?Ol[e.category]:void 0,r=Ed(e.spent);return{...e.title.trim()?{}:{title:`Describe the expense, like Taxi to the client workshop`},...e.merchant.trim()?{}:{merchant:`Enter the merchant, like Grab`},...t>0?n?.limit&&t>n.limit?{amount:`Enter ${Q(n.limit,{cents:!1})} or less, the ${n.name} limit`}:{}:{amount:`Enter the amount, like 42.50`},...n?{}:{category:`Choose a category`},...r?r>`2026-09-30`?{spent:`Pick today or an earlier day`}:{}:{spent:`Enter the date as MM/DD/YYYY`},...e.receipt?{}:{receipt:`Add a photo or PDF of the receipt`}}},onSubmit:n=>{let r=T?.editing??null,i=r??`EXP-${Math.max(_d,...a.map(gd))+1}`,o=Dd(n.amount),s={id:i,person:ll.id,title:n.title.trim(),merchant:n.merchant.trim(),category:n.category,amount:o,spent:Ed(n.spent)??`2026-09-30`,submitted:Hc,status:`Submitted`,approver:md.id,receipt:n.receipt,note:n.note.trim()||void 0};if(c(e=>r?e.map(e=>e.id===r?s:e):[s,...e]),D?.previewUrl){let e=D.previewUrl;ae(t=>({...t,[i]:e}))}E(null);let l=e({title:r?`Expense resubmitted`:`Expense submitted`,children:`${Q(o)} sent to ${md.name} for approval`,action:{label:`View`,onClick:()=>{t(l),w(i)}}})}}),ve=e=>{B.reset(e?jd(e):Ad),O(e?.receipt?{id:e.receipt,name:e.receipt,state:`uploaded`,previewUrl:k[e.id]}:null),w(null),E({editing:e?.id??null})},ye=e=>{let t=e[0];if(!t)return;let n=/\.(jpe?g|png|pdf)$/i.test(t.name)?t.size>kd?`Choose a file under 10 MB`:void 0:`Use a JPG, PNG or PDF file`;if(n){O(null),B.setValue(`receipt`,``,{touch:!0}),B.setError(`receipt`,n);return}let r=t.type.startsWith(`image/`)?URL.createObjectURL(t):void 0;O({id:`${t.name}-${t.lastModified}`,name:t.name,size:Od(t.size),state:`uploaded`,previewUrl:r}),B.setValue(`receipt`,t.name,{touch:!0})},be=B.values.category?Ol[B.values.category]:void 0,U=(e,t)=>e.includes(t)?e.filter(e=>e!==t):[...e,t],Te={status:{label:`Status`,options:yd,picked:m,setPicked:h},category:{label:`Category`,options:bd,picked:_,setPicked:v}},Ee=e=>{let{label:t,options:n,picked:a,setPicked:o}=Te[e],s={variant:`advanced`,size:`md`,dropdown:!0,selectionMode:`multiple`,selected:a.length>0,selectionCount:a.length,onClearSelection:()=>o([])},c=a.length===1?n.find(e=>e.id===a[0])?.label:t;return r?(0,Y.jsx)(i,{...s,"aria-haspopup":`dialog`,"aria-expanded":x===e,onClick:()=>S(e),children:c},e):(0,Y.jsx)(i,{...s,popoverMultiple:!0,popoverLabel:t,popoverItems:n.map(e=>({...e,selected:a.includes(e.id)})),onPopoverSelect:e=>o(U(a,e.id)),children:c},e)},G=x===`status`||x===`category`?Te[x]:null,De=(0,Y.jsx)(Re,{name:`icon-check-line`,size:`base`,decorative:!0}),K=a.length?m.length||_.length||!u.trim()?(0,Y.jsx)(oe,{title:`No expenses match`,headingLevel:2,icon:`icon-search-medium-line`,secondaryAction:{label:`Clear filters`,onClick:P},children:`Try another status or category.`}):(0,Y.jsx)(oe,{title:`No results for “${u.trim()}”`,headingLevel:2,icon:`icon-search-medium-line`,secondaryAction:{label:`Clear search`,onClick:()=>d(``)},children:`Search by description, merchant or expense number.`}):(0,Y.jsx)(oe,{title:`No expenses yet`,headingLevel:2,icon:`icon-receipt-line`,primaryAction:{label:`New expense`,onClick:()=>ve()},children:`Add a work cost you paid yourself to get it back.`}),Oe=N?(()=>{let t=Ol[N.category],{steps:n,current:r}=Md(N),i=k[N.id],a={Draft:{primaryAction:{label:`Submit expense`,onClick:()=>R(N)},secondaryAction:{label:`Delete draft`,onClick:()=>he(N)}},Submitted:{secondaryAction:{label:`Withdraw expense`,onClick:()=>z(N)}},Rejected:{primaryAction:{label:`Edit and resubmit`,onClick:()=>ve(N)}},Approved:{},Paid:{}}[N.status];return(0,Y.jsx)(Ce,{type:`standard`,title:N.title,description:N.id,open:!0,onOpenChange:e=>{e||w(null)},...a,children:(0,Y.jsxs)(M,{gap:`lg`,children:[(0,Y.jsxs)(M,{direction:`row`,gap:`md`,justify:`between`,align:`start`,children:[(0,Y.jsx)(We,{size:`md`,icon:!1,label:`Amount`,value:Q(N.amount)}),(0,Y.jsx)(Ve,{theme:jl[N.status],background:`subtle`,children:N.status})]}),N.status===`Rejected`&&N.reply?(0,Y.jsx)(Se,{theme:`negative`,title:`Rejected by ${md.name}`,children:N.reply}):null,(0,Y.jsx)(Je,{divider:!0,items:[{id:`merchant`,term:`Merchant`,description:N.merchant},{id:`category`,term:`Category`,description:t.name},{id:`date`,term:`Date`,description:Z(N.spent)}]}),N.note?(0,Y.jsx)(Je,{layout:`stacked`,items:[{id:`note`,term:`Note`,description:N.note}]}):null,N.receipt?(0,Y.jsxs)(M,{gap:`xs`,children:[(0,Y.jsx)(V,{level:3,children:`Receipt`}),(0,Y.jsx)(q,{"aria-label":`Receipt`,children:(0,Y.jsx)(s,{title:N.receipt,caption:N.receipt.split(`.`).pop()?.toUpperCase(),leading:i?(0,Y.jsx)(Ae,{src:i,alt:``}):(0,Y.jsx)(ne,{format:$e(N.receipt),size:`2xl`}),trailing:(0,Y.jsx)(l,{appearance:`flat`,level:`primary`,size:`md`,icon:`icon-download-01-line`,"aria-label":`Download receipt`,onClick:()=>e({title:`Receipt downloaded`,children:N.receipt})})})})]}):null,(0,Y.jsxs)(M,{gap:`sm`,children:[(0,Y.jsx)(V,{level:3,children:`Approval`}),(0,Y.jsx)(Be,{orientation:`vertical`,"aria-label":`Approval progress`,steps:n,current:r})]})]})})})():void 0;return(0,Y.jsxs)(uu,{module:`expenses`,page:`my-expenses`,onNavigate:pe,sidePanel:Oe,pageHeader:{title:`My expenses`,description:`Work costs you paid yourself, approved by ${md.name}.`,secondary:[{id:`export`,label:`Export`,icon:`icon-download-01-line`,onClick:()=>e({title:`Expenses exported`,children:`${W(A.length,`expense`)} · CSV`})}],primary:{label:`New expense`,onClick:()=>ve()}},children:[(0,Y.jsxs)(M,{gap:`xl`,children:[(0,Y.jsxs)(H,{columns:`repeat(auto-fit, minmax(min(100%, 400px), 1fr))`,gap:`md`,children:[(0,Y.jsx)(Ue,{theme:`shadow`,as:`section`,"aria-labelledby":`my-expenses-owed`,children:(0,Y.jsxs)(M,{gap:`xl`,justify:`between`,height:`fill`,children:[(0,Y.jsxs)(M,{gap:`2xs`,children:[(0,Y.jsx)(V,{level:2,id:`my-expenses-owed`,textStyle:`Body/Base/Bold`,children:`Not paid yet`}),(0,Y.jsx)(j,{as:`span`,textStyle:`Display/1`,tabularNumbers:!0,children:Q(ce)})]}),r?(0,Y.jsx)(Je,{stackBelow:0,items:se.map(e=>({id:e.status,term:`${e.label} (${e.count})`,description:Q(e.sum)}))}):(0,Y.jsx)(H,{columns:`repeat(auto-fit, minmax(min(100%, 104px), 1fr))`,gap:`xs`,children:se.map(e=>(0,Y.jsx)(ge,{surface:`surface-alt`,radius:`lg`,padding:`md`,children:(0,Y.jsxs)(M,{gap:`3xs`,children:[(0,Y.jsx)(j,{textStyle:`Body/Small/Regular`,tone:`light`,children:e.label}),(0,Y.jsx)(j,{as:`span`,textStyle:`Heading/4`,tabularNumbers:!0,children:Q(e.sum)}),(0,Y.jsx)(j,{textStyle:`Body/Small/Regular`,tone:`light`,children:W(e.count,`expense`)})]})},e.status))})]})}),le?(0,Y.jsx)(Ue,{theme:`solid`,color:`neutral`,as:`section`,"aria-labelledby":`my-expenses-attention`,children:(0,Y.jsxs)(M,{gap:`xl`,justify:`between`,height:`fill`,children:[(0,Y.jsxs)(M,{direction:`row`,gap:`sm`,justify:`between`,align:`center`,children:[(0,Y.jsx)(V,{level:2,id:`my-expenses-attention`,textStyle:`Body/Base/Bold`,children:le.title}),(0,Y.jsx)(Ve,{theme:`inverse`,leadingIcon:!1,children:le.status})]}),(0,Y.jsxs)(M,{gap:`2xs`,children:[(0,Y.jsx)(j,{as:`span`,textStyle:`Heading/1`,tabularNumbers:!0,children:Q(le.amount)}),(0,Y.jsx)(j,{textStyle:`Body/Small/Regular`,tone:`light`,children:le.status===`Rejected`?le.reply??`${md.name} rejected it.`:`Not sent yet. ${md.name} approves it once you submit it.`})]}),(0,Y.jsx)(M,{align:`start`,children:(0,Y.jsx)(f,{level:`tertiary`,onClick:()=>w(le.id),children:le.status===`Rejected`?`Fix expense`:`Finish expense`})})]})}):null]}),r?(0,Y.jsxs)(M,{gap:`sm`,children:[(0,Y.jsx)(Ke,{"aria-label":`Search expenses`,placeholder:`Search expenses`,value:u,onValueChange:d}),(0,Y.jsxs)(M,{direction:`row`,gap:`xs`,role:`group`,"aria-label":`Filters`,style:{overflowX:`auto`},children:[Ee(`status`),Ee(`category`),(0,Y.jsx)(i,{variant:`advanced`,size:`md`,dropdown:!0,"aria-haspopup":`dialog`,"aria-expanded":x===`sort`,selected:I!==Cd[0],onClick:()=>S(`sort`),onClearSelection:()=>b(Sd),children:I===Cd[0]?`Sort`:I.label})]}),A.length?(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsxs)(j,{textStyle:`Body/Small/Regular`,tone:`base`,children:[W(A.length,`expense`),` · `,Q(A.reduce((e,t)=>e+t.amount,0))]}),(0,Y.jsx)(q,{"aria-label":`My expenses`,children:A.map(e=>{let t=Ol[e.category];return(0,Y.jsx)(s,{title:e.title,caption:`${Z(e.spent,{year:!1})} · ${e.merchant}`,selected:e.id===C,leading:(0,Y.jsx)(_e,{icon:t.icon,theme:t.theme,background:`subtle`,size:`md`}),trailing:(0,Y.jsxs)(M,{gap:`2xs`,align:`end`,children:[(0,Y.jsx)(j,{as:`span`,textStyle:`Body/Base/Bold`,children:Q(e.amount)}),(0,Y.jsx)(Ve,{size:`sm`,theme:jl[e.status],background:`subtle`,children:e.status})]}),onClick:()=>w(e.id)},e.id)})})]}):K]}):(0,Y.jsxs)(M,{gap:`md`,children:[(0,Y.jsxs)(H,{columns:`minmax(0, 240px) 1fr`,gap:`sm`,align:`center`,children:[(0,Y.jsx)(Ke,{"aria-label":`Search expenses`,placeholder:`Search expenses`,value:u,onValueChange:d}),(0,Y.jsxs)(M,{direction:`row`,gap:`xs`,align:`center`,wrap:!0,children:[Ee(`status`),Ee(`category`),ue>=2?(0,Y.jsx)(f,{level:`tertiary`,onClick:P,children:`Clear all`}):null]})]}),(0,Y.jsx)(o,{"aria-label":`My expenses`,rows:A,getRowId:e=>e.id,sort:y,onSortChange:b,currentRowId:C,onRowClick:e=>w(e.id),empty:K,columns:[{id:`expense`,header:`Expense`,cell:e=>{let t=Ol[e.category];return(0,Y.jsx)(fe,{bold:!0,media:(0,Y.jsx)(_e,{icon:t.icon,theme:t.theme,background:`subtle`,size:`sm`}),caption:`${e.merchant} · ${t.name}`,children:e.title})}},{id:`spent`,header:`Date`,width:`144px`,sortable:!0,cell:e=>(0,Y.jsx)(g,{children:Z(e.spent)})},{id:`amount`,header:`Amount`,width:`136px`,align:`right`,sortable:!0,cell:e=>(0,Y.jsx)(g,{children:Q(e.amount)})},{id:`status`,header:`Status`,width:`152px`,cell:e=>(0,Y.jsx)(te,{children:(0,Y.jsx)(Ve,{theme:jl[e.status],background:`subtle`,children:e.status})})}]}),A.length?(0,Y.jsxs)(j,{textStyle:`Body/Small/Regular`,tone:`base`,children:[W(A.length,`expense`),` · `,Q(A.reduce((e,t)=>e+t.amount,0))]}):null]})]}),(0,Y.jsx)(ie,{open:G!==null,onOpenChange:e=>{e||S(null)},title:G?.label??`Filter`,primaryAction:{label:`Show ${W(A.length,`expense`)}`},children:G?(0,Y.jsx)(q,{"aria-label":G.label,children:G.options.map(e=>{let t=G.picked.includes(e.id);return(0,Y.jsx)(s,{title:e.label,leading:e.leading,selected:t,trailing:t?De:void 0,onClick:()=>G.setPicked(U(G.picked,e.id))},e.id)})}):null}),(0,Y.jsx)(ie,{open:x===`sort`,onOpenChange:e=>{e||S(null)},title:`Sort by`,children:(0,Y.jsx)(q,{"aria-label":`Sort by`,children:Cd.map(e=>(0,Y.jsx)(s,{title:e.label,selected:e===I,trailing:e===I?De:void 0,onClick:()=>{b(e.sort),S(null)}},e.id))})}),(0,Y.jsxs)(Me,{open:T!==null,onOpenChange:e=>{e||E(null)},title:T?.editing?`Edit expense`:`New expense`,description:`${md.name} gets it for approval.`,onSubmit:B.handleSubmit,primaryAction:{label:T?.editing?`Resubmit expense`:`Submit expense`},secondaryAction:{label:`Cancel`},children:[(0,Y.jsx)(p,{label:`Description`,placeholder:`Taxi to the client workshop`,autoComplete:`off`,"data-autofocus":``,...B.field(`title`)}),(0,Y.jsx)(p,{label:`Merchant`,placeholder:`Grab`,autoComplete:`off`,...B.field(`merchant`)}),(0,Y.jsxs)(H,{columns:{mobile:1,desktop:2},gap:`md`,align:`start`,children:[(0,Y.jsx)(p,{label:`Amount`,inputMode:`decimal`,leading:`icon-currency-dollar-line`,placeholder:`42.50`,autoComplete:`off`,...B.field(`amount`)}),(0,Y.jsx)(n,{label:`Date`,...B.dateField(`spent`)})]}),(0,Y.jsx)(ee,{label:`Category`,placeholder:`Choose a category`,options:kl.map(e=>({label:e.name,value:e.id})),helpText:be?.limit?`Up to ${Q(be.limit,{cents:!1})} per expense`:void 0,...B.selectField(`category`)}),(0,Y.jsx)(F,{label:`Note`,labelOptional:!0,rows:2,placeholder:`Who joined, or what it was for`,...B.field(`note`)}),(0,Y.jsx)(xe,{label:`Receipt`,accept:`image/jpeg,image/png,application/pdf`,caption:`JPG, PNG or PDF, up to 10 MB`,thumbnail:D?.previewUrl?`photo`:`file`,files:D?[D]:[],onFilesAdd:ye,error:B.fieldError(`receipt`),onRemove:()=>{O(null),B.setValue(`receipt`,``,{touch:!0})}})]})]})}var Pd=`/**
 * Template: HR · Expenses › My expenses. The signed-in person's own expense claims:
 * - What isn't paid yet, as one figure, with the three steps behind it: submitted, approved, paid this quarter.
 * - What needs you: the last rejected claim (or a draft) as the page's one Solid card, with a button that opens it.
 * - Every claim in a Table on a Surface card, with Search, Status and Category filter chips and sortable Date and
 *   Amount columns. On a phone the claims become a List, and the chips (plus Sort) open Bottom Sheets.
 * - A row opens the claim in a Side Panel: amount and status, the facts, the receipt and the approval progress, with the
 *   actions its status allows (submit or delete a draft, withdraw a submitted claim, fix and resubmit a rejected one).
 *   A change acts at once, closes the panel and offers Undo in a Toast.
 * - New expense opens a validated ModalForm with a receipt upload; the claim lands in the table and the totals.
 *
 * Copy it with ./HrShell, ./data and ./assets into your app and replace the sample data. Render it inside your app's
 * <ZenProvider>. Uses only @zen-ds/react components, no custom CSS.
 */
import { useMemo, useState } from "react";
import {
  Badge,
  BottomSheet,
  Button,
  Chip,
  DateField,
  DescriptionList,
  DockIcon,
  EmptyState,
  FileIcon,
  FileUpload,
  Grid,
  Heading,
  Icon,
  IconButton,
  InlineMessage,
  InputField,
  List,
  ListItem,
  Metric,
  ModalForm,
  plural,
  Search,
  SelectField,
  SidePanel,
  Stack,
  Stepper,
  Table,
  TableBadges,
  TableMedia,
  TableText,
  Text,
  TextAreaField,
  Thumbnail,
  fileIconFormatOf,
  useFormState,
  useToast,
  useZen,
  type IconName,
  type StepperStep,
  type TableSort,
  type UploaderFile,
  Box,
  Card,
} from "@zen-ds/react";
import { HrShell, hrModules, type HrNavigate } from "./HrShell";
import {
  claimStatuses,
  claimStatusTheme,
  currentUser,
  expenseCategories,
  expenseCategoryList,
  expenseClaims,
  formatDate,
  formatMoney,
  formatRelative,
  now,
  people,
  toDate,
  toIsoDay,
  today,
  type ClaimStatus,
  type ExpenseCategoryId,
  type ExpenseClaim,
} from "./data";

/* ── Data: the signed-in person's claims; their manager approves them ─────────────────────────────────────────── */
const myClaims = expenseClaims.filter((claim) => claim.person === currentUser.id);
const approver = people[currentUser.manager ?? currentUser.id];
/** "Paid this quarter" counts payouts from the first day of the current quarter. */
const quarterStart = (() => { const day = toDate(today); return toIsoDay(new Date(day.getFullYear(), Math.floor(day.getMonth() / 3) * 3, 1)); })();
/** Claim numbers continue from the highest one in the workspace (EXP-1053 next). */
const numberOf = (claim: ExpenseClaim) => Number(claim.id.replace("EXP-", ""));
const lastClaimNumber = Math.max(...expenseClaims.map(numberOf));

/** The steps to a payout, shown under what isn't paid yet. */
const tiles: Array<{ status: ClaimStatus; label: string }> = [
  { status: "Submitted", label: "Submitted" },
  { status: "Approved", label: "Approved" },
  { status: "Paid", label: "Paid this quarter" },
];

type FilterOption = { id: string; label: string; leading?: IconName };
const statusOptions: FilterOption[] = claimStatuses.map((status) => ({ id: status, label: status }));
const categoryOptions: FilterOption[] = expenseCategoryList.map((category) => ({ id: category.id, label: category.name, leading: category.icon }));

/** Date and Amount sort in the Table headers; on a phone the same four orders sit in a Sort sheet. */
const sorters: Record<string, (a: ExpenseClaim, b: ExpenseClaim) => number> = {
  spent: (a, b) => a.spent.localeCompare(b.spent),
  amount: (a, b) => a.amount - b.amount,
};
const defaultSort: TableSort = { columnId: "spent", direction: "desc" };
const sortChoices: Array<{ id: string; label: string; sort: TableSort }> = [
  { id: "spent-desc", label: "Newest first", sort: defaultSort },
  { id: "spent-asc", label: "Oldest first", sort: { columnId: "spent", direction: "asc" } },
  { id: "amount-desc", label: "Highest amount", sort: { columnId: "amount", direction: "desc" } },
  { id: "amount-asc", label: "Lowest amount", sort: { columnId: "amount", direction: "asc" } },
];

/* ── Form helpers: DateField speaks MM/DD/YYYY, the data ISO days; amounts are typed as text ─────────────────── */
type ExpenseValues = { title: string; merchant: string; amount: string; category: string; spent: string; note: string; receipt: string };
const pad = (value: number) => String(value).padStart(2, "0");
const toFieldDate = (day: string) => { const date = toDate(day); return \`\${pad(date.getMonth() + 1)}/\${pad(date.getDate())}/\${date.getFullYear()}\`; };
const fromFieldDate = (text: string) => {
  const match = /^(\\d{1,2})\\/(\\d{1,2})\\/(\\d{4})$/.exec(text.trim());
  if (!match) return null;
  const date = new Date(Number(match[3]), Number(match[1]) - 1, Number(match[2]));
  return date.getMonth() === Number(match[1]) - 1 ? toIsoDay(date) : null;
};
const parseAmount = (text: string) => { const clean = text.replace(/[$,\\s]/g, ""); return /^\\d+(\\.\\d{1,2})?$/.test(clean) ? Number(clean) : Number.NaN; };
const fileSize = (bytes: number) => (bytes < 1_000_000 ? \`\${Math.max(1, Math.round(bytes / 1000))} KB\` : \`\${(bytes / 1_000_000).toFixed(1)} MB\`);
const maxReceiptBytes = 10_000_000;
const blankExpense: ExpenseValues = { title: "", merchant: "", amount: "", category: "", spent: toFieldDate(today), note: "", receipt: "" };
const valuesOf = (claim: ExpenseClaim): ExpenseValues => ({
  title: claim.title, merchant: claim.merchant, amount: claim.amount.toFixed(2), category: claim.category, spent: toFieldDate(claim.spent), note: claim.note ?? "", receipt: claim.receipt ?? "",
});

/** The approval progress of a claim: submitted → approved (or rejected) → paid. */
function progressOf(claim: ExpenseClaim): { steps: StepperStep[]; current: number } {
  const submitted: StepperStep = { id: "submitted", title: "Submitted", caption: claim.submitted ? formatRelative(claim.submitted) : "Not submitted yet" };
  const decided = claim.decided ? \`\${approver.name} · \${formatRelative(claim.decided)}\` : undefined;
  if (claim.status === "Rejected") return { steps: [submitted, { id: "rejected", title: "Rejected", caption: decided, error: true }], current: 1 };
  const steps: StepperStep[] = [
    submitted,
    { id: "approved", title: "Approved", caption: decided ?? (claim.status === "Submitted" ? \`Waiting for \${approver.name}\` : approver.name) },
    { id: "paid", title: "Paid", caption: claim.paid ? formatDate(claim.paid) : "With the next payout" },
  ];
  return { steps, current: { Draft: 0, Submitted: 1, Approved: 2, Paid: 3 }[claim.status] };
}

export function HrMyExpensesTemplate() {
  const { toast, dismiss } = useToast();
  const phone = useZen()?.breakpoint === "mobile";
  const [claims, setClaims] = useState(myClaims);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string[]>([]);
  const [categoryFilter, setCategoryFilter] = useState<string[]>([]);
  const [sort, setSort] = useState<TableSort | null>(defaultSort);
  const [sheet, setSheet] = useState<"status" | "category" | "sort" | null>(null);
  const [openId, setOpenId] = useState<string | null>(null);
  // The form either creates a claim (null) or fixes a rejected one and sends it again (its id).
  const [form, setForm] = useState<{ editing: string | null } | null>(null);
  const [receiptFile, setReceiptFile] = useState<UploaderFile | null>(null);
  // Photos picked in this session keep a preview for the claim's receipt thumbnail.
  const [previews, setPreviews] = useState<Record<string, string>>({});

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = claims.filter((claim) =>
      (!q || [claim.title, claim.merchant, claim.id, expenseCategories[claim.category].name].some((text) => text.toLowerCase().includes(q)))
      && (!statusFilter.length || statusFilter.includes(claim.status))
      && (!categoryFilter.length || categoryFilter.includes(claim.category)));
    if (!sort) return list;
    const direction = sort.direction === "asc" ? 1 : -1;
    return [...list].sort((a, b) => sorters[sort.columnId](a, b) * direction);
  }, [claims, query, statusFilter, categoryFilter, sort]);

  // Open totals per status; Paid only counts this quarter's payouts.
  const totals = tiles.map((tile) => {
    const list = claims.filter((claim) => claim.status === tile.status && (tile.status !== "Paid" || (claim.paid ?? "") >= quarterStart));
    return { ...tile, count: list.length, sum: list.reduce((sum, claim) => sum + claim.amount, 0) };
  });
  /** Submitted or approved, not paid yet. */
  const owed = totals.filter((tile) => tile.status !== "Paid").reduce((sum, tile) => sum + tile.sum, 0);
  /** What waits for you: the last rejected claim, else a draft. */
  const attention = claims.find((claim) => claim.status === "Rejected") ?? claims.find((claim) => claim.status === "Draft");
  const opened = claims.find((claim) => claim.id === openId) ?? null;
  const activeFilters = (query.trim() ? 1 : 0) + (statusFilter.length ? 1 : 0) + (categoryFilter.length ? 1 : 0);
  const clearFilters = () => { setQuery(""); setStatusFilter([]); setCategoryFilter([]); };
  const sortChoice = sortChoices.find((choice) => choice.sort.columnId === sort?.columnId && choice.sort.direction === sort?.direction) ?? sortChoices[0];

  const navigate: HrNavigate = (target) => {
    if (target.module === "expenses" && target.page === "my-expenses") return;
    if (target.module === "home") { toast({ title: "Home isn't part of this demo" }); return; }
    const { title, sections } = hrModules[target.module];
    const pages = sections.flatMap((section) => section.items.flatMap((item) => [item, ...(item.children ?? [])]));
    const page = pages.find((item) => item.id === (target.page ?? pages[0]?.id));
    toast({ title: \`\${page?.label ?? title} isn't part of this demo\` });
  };

  /* ── Claim actions: each change shows at once and closes the panel (its actions change with the status); the Toast
     offers Undo, which also closes it ── */
  const update = (id: string, patch: Partial<ExpenseClaim>) => setClaims((list) => list.map((claim) => (claim.id === id ? { ...claim, ...patch } : claim)));
  const undoable = (title: string, children: string, undo: () => void) => {
    const toastId = toast({ title, children, action: { label: "Undo", onClick: () => { undo(); dismiss(toastId); } } });
  };
  const submitDraft = (claim: ExpenseClaim) => {
    update(claim.id, { status: "Submitted", submitted: now });
    setOpenId(null);
    undoable("Expense submitted", \`Sent to \${approver.name} for approval\`, () => update(claim.id, { status: claim.status, submitted: claim.submitted }));
  };
  const withdraw = (claim: ExpenseClaim) => {
    update(claim.id, { status: "Draft", submitted: undefined });
    setOpenId(null);
    undoable("Expense withdrawn", \`\${claim.id} is a draft again\`, () => update(claim.id, { status: claim.status, submitted: claim.submitted }));
  };
  const deleteDraft = (claim: ExpenseClaim) => {
    const index = claims.findIndex((item) => item.id === claim.id);
    setClaims((list) => list.filter((item) => item.id !== claim.id));
    setOpenId(null);
    undoable("Draft deleted", claim.title, () => setClaims((list) => [...list.slice(0, index), claim, ...list.slice(index)]));
  };

  /* ── New expense, or a rejected claim fixed and sent again ── */
  const expense = useFormState({
    initialValues: blankExpense,
    validate: (values) => {
      const amount = parseAmount(values.amount);
      const category = values.category ? expenseCategories[values.category as ExpenseCategoryId] : undefined;
      const spent = fromFieldDate(values.spent);
      return {
        ...(values.title.trim() ? {} : { title: "Describe the expense, like Taxi to the client workshop" }),
        ...(values.merchant.trim() ? {} : { merchant: "Enter the merchant, like Grab" }),
        ...(!(amount > 0) ? { amount: "Enter the amount, like 42.50" }
          : category?.limit && amount > category.limit ? { amount: \`Enter \${formatMoney(category.limit, { cents: false })} or less, the \${category.name} limit\` } : {}),
        ...(category ? {} : { category: "Choose a category" }),
        ...(!spent ? { spent: "Enter the date as MM/DD/YYYY" } : spent > today ? { spent: "Pick today or an earlier day" } : {}),
        ...(values.receipt ? {} : { receipt: "Add a photo or PDF of the receipt" }),
      };
    },
    onSubmit: (values) => {
      const editing = form?.editing ?? null;
      const id = editing ?? \`EXP-\${Math.max(lastClaimNumber, ...claims.map(numberOf)) + 1}\`;
      const amount = parseAmount(values.amount);
      const claim: ExpenseClaim = {
        id, person: currentUser.id, title: values.title.trim(), merchant: values.merchant.trim(), category: values.category as ExpenseCategoryId,
        amount, spent: fromFieldDate(values.spent) ?? today, submitted: now, status: "Submitted", approver: approver.id, receipt: values.receipt, note: values.note.trim() || undefined,
      };
      setClaims((list) => (editing ? list.map((item) => (item.id === editing ? claim : item)) : [claim, ...list]));
      if (receiptFile?.previewUrl) { const url = receiptFile.previewUrl; setPreviews((map) => ({ ...map, [id]: url })); }
      setForm(null);
      const toastId = toast({
        title: editing ? "Expense resubmitted" : "Expense submitted",
        children: \`\${formatMoney(amount)} sent to \${approver.name} for approval\`,
        action: { label: "View", onClick: () => { dismiss(toastId); setOpenId(id); } },
      });
    },
  });
  const startExpense = (claim?: ExpenseClaim) => {
    expense.reset(claim ? valuesOf(claim) : blankExpense);
    setReceiptFile(claim?.receipt ? { id: claim.receipt, name: claim.receipt, state: "uploaded", previewUrl: previews[claim.id] } : null);
    setOpenId(null);
    setForm({ editing: claim?.id ?? null });
  };
  const addReceipt = (files: File[]) => {
    const file = files[0];
    if (!file) return;
    const problem = !/\\.(jpe?g|png|pdf)$/i.test(file.name) ? "Use a JPG, PNG or PDF file" : file.size > maxReceiptBytes ? "Choose a file under 10 MB" : undefined;
    if (problem) { setReceiptFile(null); expense.setValue("receipt", "", { touch: true }); expense.setError("receipt", problem); return; }
    const previewUrl = file.type.startsWith("image/") ? URL.createObjectURL(file) : undefined;
    setReceiptFile({ id: \`\${file.name}-\${file.lastModified}\`, name: file.name, size: fileSize(file.size), state: "uploaded", previewUrl });
    expense.setValue("receipt", file.name, { touch: true });
  };
  const pickedCategory = expense.values.category ? expenseCategories[expense.values.category as ExpenseCategoryId] : undefined;

  /* ── Filters: Chip popovers on a desktop; on a phone each chip opens a Bottom Sheet with the same choices ── */
  const toggle = (list: string[], value: string) => (list.includes(value) ? list.filter((item) => item !== value) : [...list, value]);
  const filters = {
    status: { label: "Status", options: statusOptions, picked: statusFilter, setPicked: setStatusFilter },
    category: { label: "Category", options: categoryOptions, picked: categoryFilter, setPicked: setCategoryFilter },
  };
  const filterChip = (id: keyof typeof filters) => {
    const { label, options, picked, setPicked } = filters[id];
    const shared = {
      variant: "advanced", size: "md", dropdown: true, selectionMode: "multiple", selected: picked.length > 0, selectionCount: picked.length, onClearSelection: () => setPicked([]),
    } as const;
    const chipLabel = picked.length === 1 ? options.find((option) => option.id === picked[0])?.label : label;
    return phone
      ? <Chip key={id} {...shared} aria-haspopup="dialog" aria-expanded={sheet === id} onClick={() => setSheet(id)}>{chipLabel}</Chip>
      : (
        <Chip key={id} {...shared} popoverMultiple popoverLabel={label} popoverItems={options.map((option) => ({ ...option, selected: picked.includes(option.id) }))}
          onPopoverSelect={(item) => setPicked(toggle(picked, item.id))}>{chipLabel}</Chip>
      );
  };
  const sheetFilter = sheet === "status" || sheet === "category" ? filters[sheet] : null;
  const check = <Icon name="icon-check-line" size="base" decorative />;

  const emptyState = !claims.length
    ? <EmptyState title="No expenses yet" headingLevel={2} icon="icon-receipt-line" primaryAction={{ label: "New expense", onClick: () => startExpense() }}>Add a work cost you paid yourself to get it back.</EmptyState>
    : statusFilter.length || categoryFilter.length || !query.trim()
      ? <EmptyState title="No expenses match" headingLevel={2} icon="icon-search-medium-line" secondaryAction={{ label: "Clear filters", onClick: clearFilters }}>Try another status or category.</EmptyState>
      : <EmptyState title={\`No results for “\${query.trim()}”\`} headingLevel={2} icon="icon-search-medium-line" secondaryAction={{ label: "Clear search", onClick: () => setQuery("") }}>Search by description, merchant or expense number.</EmptyState>;

  const panel = opened ? (() => {
    const category = expenseCategories[opened.category];
    const { steps, current } = progressOf(opened);
    const preview = previews[opened.id];
    // Only a draft, a submitted claim and a rejected one have something left to do.
    const actions = {
      Draft: { primaryAction: { label: "Submit expense", onClick: () => submitDraft(opened) }, secondaryAction: { label: "Delete draft", onClick: () => deleteDraft(opened) } },
      Submitted: { secondaryAction: { label: "Withdraw expense", onClick: () => withdraw(opened) } },
      Rejected: { primaryAction: { label: "Edit and resubmit", onClick: () => startExpense(opened) } },
      Approved: {},
      Paid: {},
    }[opened.status];
    return (
      <SidePanel type="standard" title={opened.title} description={opened.id} open onOpenChange={(open) => { if (!open) setOpenId(null); }} {...actions}>
        <Stack gap="lg">
          <Stack direction="row" gap="md" justify="between" align="start">
            <Metric size="md" icon={false} label="Amount" value={formatMoney(opened.amount)} />
            <Badge theme={claimStatusTheme[opened.status]} background="subtle">{opened.status}</Badge>
          </Stack>
          {opened.status === "Rejected" && opened.reply ? <InlineMessage theme="negative" title={\`Rejected by \${approver.name}\`}>{opened.reply}</InlineMessage> : null}
          <DescriptionList divider items={[
            { id: "merchant", term: "Merchant", description: opened.merchant },
            { id: "category", term: "Category", description: category.name },
            { id: "date", term: "Date", description: formatDate(opened.spent) },
          ]} />
          {opened.note ? <DescriptionList layout="stacked" items={[{ id: "note", term: "Note", description: opened.note }]} /> : null}
          {opened.receipt ? (
            <Stack gap="xs">
              <Heading level={3}>Receipt</Heading>
              <List aria-label="Receipt">
                <ListItem title={opened.receipt} caption={opened.receipt.split(".").pop()?.toUpperCase()}
                  leading={preview ? <Thumbnail src={preview} alt="" /> : <FileIcon format={fileIconFormatOf(opened.receipt)} size="2xl" />}
                  trailing={<IconButton appearance="flat" level="primary" size="md" icon="icon-download-01-line" aria-label="Download receipt" onClick={() => toast({ title: "Receipt downloaded", children: opened.receipt })} />} />
              </List>
            </Stack>
          ) : null}
          <Stack gap="sm">
            <Heading level={3}>Approval</Heading>
            <Stepper orientation="vertical" aria-label="Approval progress" steps={steps} current={current} />
          </Stack>
        </Stack>
      </SidePanel>
    );
  })() : undefined;

  return (
    <HrShell module="expenses" page="my-expenses" onNavigate={navigate} sidePanel={panel}
      pageHeader={{ title: "My expenses", description: \`Work costs you paid yourself, approved by \${approver.name}.\`,
        secondary: [{ id: "export", label: "Export", icon: "icon-download-01-line", onClick: () => toast({ title: "Expenses exported", children: \`\${plural(shown.length, "expense")} · CSV\` }) }],
        primary: { label: "New expense", onClick: () => startExpense() } }}>
      <Stack gap="xl">
        {/* Side by side from 816px of room, stacked below it; alone, the first card takes the row. */}
        <Grid columns="repeat(auto-fit, minmax(min(100%, 400px), 1fr))" gap="md">
          <Card theme="shadow" as="section" aria-labelledby="my-expenses-owed">
            <Stack gap="xl" justify="between" height="fill">
              <Stack gap="2xs">
                <Heading level={2} id="my-expenses-owed" textStyle="Body/Base/Bold">Not paid yet</Heading>
                <Text as="span" textStyle="Display/1" tabularNumbers>{formatMoney(owed)}</Text>
              </Stack>
              {/* Three small trays; on a phone they would break two and one, so it lists the same steps. */}
              {phone ? (
                <DescriptionList stackBelow={0} items={totals.map((tile) => ({ id: tile.status, term: \`\${tile.label} (\${tile.count})\`, description: formatMoney(tile.sum) }))} />
              ) : (
                <Grid columns="repeat(auto-fit, minmax(min(100%, 104px), 1fr))" gap="xs">
                  {totals.map((tile) => (
                    <Box key={tile.status} surface="surface-alt" radius="lg" padding="md">
                      <Stack gap="3xs">
                        <Text textStyle="Body/Small/Regular" tone="light">{tile.label}</Text>
                        <Text as="span" textStyle="Heading/4" tabularNumbers>{formatMoney(tile.sum)}</Text>
                        <Text textStyle="Body/Small/Regular" tone="light">{plural(tile.count, "expense")}</Text>
                      </Stack>
                    </Box>
                  ))}
                </Grid>
              )}
            </Stack>
          </Card>
          {attention ? (
            <Card theme="solid" color="neutral" as="section" aria-labelledby="my-expenses-attention">
              <Stack gap="xl" justify="between" height="fill">
                <Stack direction="row" gap="sm" justify="between" align="center">
                  <Heading level={2} id="my-expenses-attention" textStyle="Body/Base/Bold">{attention.title}</Heading>
                  <Badge theme="inverse" leadingIcon={false}>{attention.status}</Badge>
                </Stack>
                <Stack gap="2xs">
                  <Text as="span" textStyle="Heading/1" tabularNumbers>{formatMoney(attention.amount)}</Text>
                  <Text textStyle="Body/Small/Regular" tone="light">{attention.status === "Rejected" ? attention.reply ?? \`\${approver.name} rejected it.\` : \`Not sent yet. \${approver.name} approves it once you submit it.\`}</Text>
                </Stack>
                <Stack align="start">
                  <Button level="tertiary" onClick={() => setOpenId(attention.id)}>{attention.status === "Rejected" ? "Fix expense" : "Finish expense"}</Button>
                </Stack>
              </Stack>
            </Card>
          ) : null}
        </Grid>

        {phone ? (
          // Phone: Search, one row of chips that scrolls sideways, the result count, then the claims as a List.
          <Stack gap="sm">
            <Search aria-label="Search expenses" placeholder="Search expenses" value={query} onValueChange={setQuery} />
            <Stack direction="row" gap="xs" role="group" aria-label="Filters" style={{ overflowX: "auto" }}>
              {filterChip("status")}
              {filterChip("category")}
              <Chip variant="advanced" size="md" dropdown aria-haspopup="dialog" aria-expanded={sheet === "sort"} selected={sortChoice !== sortChoices[0]}
                onClick={() => setSheet("sort")} onClearSelection={() => setSort(defaultSort)}>{sortChoice === sortChoices[0] ? "Sort" : sortChoice.label}</Chip>
            </Stack>
            {shown.length ? (
              <>
                <Text textStyle="Body/Small/Regular" tone="base">{plural(shown.length, "expense")} · {formatMoney(shown.reduce((sum, claim) => sum + claim.amount, 0))}</Text>
                <List aria-label="My expenses">
                  {shown.map((claim) => {
                    const category = expenseCategories[claim.category];
                    return (
                      <ListItem key={claim.id} title={claim.title} caption={\`\${formatDate(claim.spent, { year: false })} · \${claim.merchant}\`} selected={claim.id === openId}
                        leading={<DockIcon icon={category.icon} theme={category.theme} background="subtle" size="md" />}
                        trailing={(
                          <Stack gap="2xs" align="end">
                            <Text as="span" textStyle="Body/Base/Bold">{formatMoney(claim.amount)}</Text>
                            <Badge size="sm" theme={claimStatusTheme[claim.status]} background="subtle">{claim.status}</Badge>
                          </Stack>
                        )}
                        onClick={() => setOpenId(claim.id)} />
                    );
                  })}
                </List>
              </>
            ) : emptyState}
          </Stack>
        ) : (
          // Desktop: the toolbar, the claims Table and the result count sit on the page, like My leaves (a Surface
          // container here would need the Sidebar's shadow; the page reads cleaner without one).
          <Stack gap="md">
            {/* Search fills its column; the filter chips (and Clear all, once two filters are on) share the rest. */}
            <Grid columns="minmax(0, 240px) 1fr" gap="sm" align="center">
              <Search aria-label="Search expenses" placeholder="Search expenses" value={query} onValueChange={setQuery} />
              <Stack direction="row" gap="xs" align="center" wrap>
                {filterChip("status")}
                {filterChip("category")}
                {activeFilters >= 2 ? <Button level="tertiary" onClick={clearFilters}>Clear all</Button> : null}
              </Stack>
            </Grid>
            <Table aria-label="My expenses" rows={shown} getRowId={(row) => row.id} sort={sort} onSortChange={setSort} currentRowId={openId} onRowClick={(row) => setOpenId(row.id)} empty={emptyState}
              columns={[
                { id: "expense", header: "Expense", cell: (row) => {
                  const category = expenseCategories[row.category];
                  return <TableMedia bold media={<DockIcon icon={category.icon} theme={category.theme} background="subtle" size="sm" />} caption={\`\${row.merchant} · \${category.name}\`}>{row.title}</TableMedia>;
                } },
                { id: "spent", header: "Date", width: "144px", sortable: true, cell: (row) => <TableText>{formatDate(row.spent)}</TableText> },
                { id: "amount", header: "Amount", width: "136px", align: "right", sortable: true, cell: (row) => <TableText>{formatMoney(row.amount)}</TableText> },
                { id: "status", header: "Status", width: "152px", cell: (row) => <TableBadges><Badge theme={claimStatusTheme[row.status]} background="subtle">{row.status}</Badge></TableBadges> },
              ]} />
            {shown.length ? (
              <Text textStyle="Body/Small/Regular" tone="base">{plural(shown.length, "expense")} · {formatMoney(shown.reduce((sum, claim) => sum + claim.amount, 0))}</Text>
            ) : null}
          </Stack>
        )}
      </Stack>

      {/* Phone filters: a multiple choice keeps the sheet open; Sort is one choice and closes it. */}
      <BottomSheet open={sheetFilter !== null} onOpenChange={(open) => { if (!open) setSheet(null); }} title={sheetFilter?.label ?? "Filter"}
        primaryAction={{ label: \`Show \${plural(shown.length, "expense")}\` }}>
        {sheetFilter ? (
          <List aria-label={sheetFilter.label}>
            {sheetFilter.options.map((option) => {
              const selected = sheetFilter.picked.includes(option.id);
              return <ListItem key={option.id} title={option.label} leading={option.leading} selected={selected} trailing={selected ? check : undefined} onClick={() => sheetFilter.setPicked(toggle(sheetFilter.picked, option.id))} />;
            })}
          </List>
        ) : null}
      </BottomSheet>
      <BottomSheet open={sheet === "sort"} onOpenChange={(open) => { if (!open) setSheet(null); }} title="Sort by">
        <List aria-label="Sort by">
          {sortChoices.map((choice) => (
            <ListItem key={choice.id} title={choice.label} selected={choice === sortChoice} trailing={choice === sortChoice ? check : undefined}
              onClick={() => { setSort(choice.sort); setSheet(null); }} />
          ))}
        </List>
      </BottomSheet>

      <ModalForm open={form !== null} onOpenChange={(open) => { if (!open) setForm(null); }} title={form?.editing ? "Edit expense" : "New expense"}
        description={\`\${approver.name} gets it for approval.\`} onSubmit={expense.handleSubmit}
        primaryAction={{ label: form?.editing ? "Resubmit expense" : "Submit expense" }} secondaryAction={{ label: "Cancel" }}>
        <InputField label="Description" placeholder="Taxi to the client workshop" autoComplete="off" data-autofocus="" {...expense.field("title")} />
        <InputField label="Merchant" placeholder="Grab" autoComplete="off" {...expense.field("merchant")} />
        <Grid columns={{ mobile: 1, desktop: 2 }} gap="md" align="start">
          <InputField label="Amount" inputMode="decimal" leading="icon-currency-dollar-line" placeholder="42.50" autoComplete="off" {...expense.field("amount")} />
          <DateField label="Date" {...expense.dateField("spent")} />
        </Grid>
        <SelectField label="Category" placeholder="Choose a category" options={expenseCategoryList.map((category) => ({ label: category.name, value: category.id }))}
          helpText={pickedCategory?.limit ? \`Up to \${formatMoney(pickedCategory.limit, { cents: false })} per expense\` : undefined} {...expense.selectField("category")} />
        <TextAreaField label="Note" labelOptional rows={2} placeholder="Who joined, or what it was for" {...expense.field("note")} />
        <FileUpload label="Receipt" accept="image/jpeg,image/png,application/pdf" caption="JPG, PNG or PDF, up to 10 MB" thumbnail={receiptFile?.previewUrl ? "photo" : "file"}
          files={receiptFile ? [receiptFile] : []} onFilesAdd={addReceipt} error={expense.fieldError("receipt")}
          onRemove={() => { setReceiptFile(null); expense.setValue("receipt", "", { touch: true }); }} />
      </ModalForm>
    </HrShell>
  );
}
`,Fd=wl.filter(e=>e.person===ll.id),Id=sl[ll.manager??ll.id],Ld=yl.filter(e=>e.paid),Rd=yl.map(e=>({id:e.id,label:e.name,leading:(0,Y.jsx)(_e,{theme:`emoji`,emoji:e.emoji,size:`xs`})})),zd=bl.map(e=>({id:e,label:e})),Bd={dates:(e,t)=>e.start.localeCompare(t.start),days:(e,t)=>e.days-t.days},Vd={morning:`Morning`,afternoon:`Afternoon`},Hd=e=>e.status===`Pending`||e.status===`Approved`,Ud=e=>e.note?.replace(/\.$/,``)??vl[e.kind].name,Wd=(e,t)=>e===t?Z(e,{weekday:!0}):`${Z(e,{weekday:!0,year:e.slice(0,4)!==t.slice(0,4)})} – ${Z(t,{weekday:!0})}`;function Gd(e){let t=Yc(e.start);return t>1?`in ${W(t,`day`)}`:t===1?`tomorrow`:t===0?`today`:`until ${Z(e.end,{year:!1})}`}function Kd(e){let t=Yc(e.start);return t>1?{label:`Starts in`,value:W(t,`day`)}:t>=0?{label:`Starts`,value:t?`Tomorrow`:`Today`}:{label:`Ends`,value:Z(e.end,{weekday:!0,year:!1})}}function qd(e){let t={id:`submitted`,title:`Submitted`,caption:Qc(e.submitted)},n=e.decided?Qc(e.decided):void 0,r=sl[e.approver].name;if(e.status===`Declined`)return{steps:[t,{id:`declined`,title:`Declined`,caption:`${r} · ${n}`,error:!0}],current:1};if(e.status===`Cancelled`)return{steps:[t,{id:`cancelled`,title:`Cancelled`,caption:`You · ${n}`}],current:2};let i=e.end<Vc,a=e.start<Vc;return{steps:[t,e.status===`Approved`?{id:`approval`,title:`Approved`,caption:`${r} · ${n}`}:{id:`approval`,title:`Approval`,caption:`Waiting for ${r}`},{id:`off`,title:`Time off`,caption:i?Zc(e.start,e.end):a?`Until ${Z(e.end,{year:!1})}`:`Starts ${Gd(e)}`}],current:e.status===`Pending`?1:i?3:2}}var Jd={kind:`annual`,start:``,end:``,duration:`full`,reason:``},Yd=e=>`${String(e.getMonth()+1).padStart(2,`0`)}/${String(e.getDate()).padStart(2,`0`)}/${e.getFullYear()}`,Xd=e=>{let t=/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(e.trim());if(!t)return null;let n=new Date(Number(t[3]),Number(t[1])-1,Number(t[2]));return n.getMonth()===Number(t[1])-1?qc(n):null};function Zd(e){let t=e.duration===`morning`||e.duration===`afternoon`?e.duration:void 0,n=Xd(e.start),r=t?n:Xd(e.end);if(!n||!r||r<n)return null;let i=_l(n,r,ll.country),a=hl(ll.country).filter(e=>ml(e).some(e=>e>=n&&e<=r));return{start:n,end:r,half:t,working:i,days:i?Cl(ll.id,n,r,t):0,holidays:a}}function Qd(){let{toast:e,dismiss:t}=re(),r=we()?.breakpoint===`mobile`,a=(0,J.useId)(),[c,l]=(0,J.useState)(Fd),[u,d]=(0,J.useState)(``),[m,h]=(0,J.useState)([]),[_,v]=(0,J.useState)([]),[y,ne]=(0,J.useState)({columnId:`dates`,direction:`desc`}),[b,x]=(0,J.useState)(null),[S,C]=(0,J.useState)(!1),[w,T]=(0,J.useState)(null),D=Tl(c),O=e=>D.find(t=>t.kind===e),k=c.filter(e=>Hd(e)&&e.end>=`2026-09-30`).sort((e,t)=>e.start.localeCompare(t.start))[0],ae=(0,J.useMemo)(()=>{let e=u.trim().toLowerCase(),t=c.filter(t=>(!e||[vl[t.kind].name,t.note??``,t.status,Zc(t.start,t.end)].some(t=>t.toLowerCase().includes(e)))&&(!m.length||m.includes(t.kind))&&(!_.length||_.includes(t.status)));if(!y)return t;let n=y.direction===`asc`?1:-1;return[...t].sort((e,t)=>Bd[y.columnId](e,t)*n)},[c,u,m,_,y]),A=c.find(e=>e.id===b)??null,se=`${W(ae.length,`request`)} · ${nl(ae.reduce((e,t)=>e+t.days,0))}`,ce=+!!u.trim()+ +!!m.length+ +!!_.length,le=()=>{d(``),h([]),v([])},N=t=>{if(t.module===`time-off`&&t.page===`my-leaves`)return;if(t.module===`home`){e({title:`Home isn't part of this demo`});return}let{title:n,sections:r}=nu[t.module],i=r.flatMap(e=>e.items.flatMap(e=>[e,...e.children??[]])),a=i.find(e=>e.id===(t.page??i[0]?.id));e({title:`${a?.label??n} isn't part of this demo`})},ue=(e,t)=>l(n=>n.map(n=>n.id===e?{...n,...t}:n)),P=n=>{ue(n.id,{status:`Cancelled`,decided:Hc}),x(null);let r=e({title:`Leave request cancelled`,children:`${vl[n.kind].name} · ${Zc(n.start,n.end)}`,action:{label:`Undo`,onClick:()=>{ue(n.id,{status:n.status,decided:n.decided}),t(r)}}})},F=de({initialValues:Jd,validate:e=>{let t=Xd(e.start),n=Xd(e.end),r=Zd(e),i=r&&c.find(e=>Hd(e)&&e.start<=r.end&&e.end>=r.start);return{...e.start.trim()?t?i?{start:`You already have leave on ${Zc(i.start,i.end)}`}:r?.half&&!r.working?{start:`Pick a working day for a half day`}:{}:{start:`Enter the date as MM/DD/YYYY`}:{start:`Enter the first day, like 10/12/2026`},...r?.half?{}:e.end.trim()?n?t&&n<t?{end:`Pick a day on or after the first day`}:r&&!r.working?{end:`Include at least one working day`}:{}:{end:`Enter the date as MM/DD/YYYY`}:{end:`Enter the last day, like 10/14/2026`},...e.reason.trim()?{}:{reason:`Add a short reason, like Trip to Japan`}}},onSubmit:n=>{let r=Zd(n),i={id:`leave-${Date.now()}`,person:ll.id,kind:n.kind,start:r.start,end:r.end,days:r.days,half:r.half,status:`Pending`,submitted:Hc,approver:Id.id,note:n.reason.trim()};l(e=>[i,...e]),le(),C(!1);let a=e({title:`Leave request sent`,children:`${nl(r.days)} · ${Zc(r.start,r.end)}`,action:{label:`View`,onClick:()=>{t(a),x(i.id)}}})}}),I=(e=Jd)=>{F.reset(e),x(null),C(!0)},pe=F.dateField(`start`),L=e=>{let t=Xd(e),n=Xd(F.values.end);t&&(!n||n<t)&&F.setValue(`end`,e)},me=vl[F.values.kind],R=O(me.id),z=Zd(F.values),he=R.available-R.pending,ge=F.values.duration!==`full`,B=(e,t)=>e.includes(t)?e.filter(e=>e!==t):[...e,t],ve={kind:{label:`Leave type`,options:Rd,picked:m,setPicked:h},status:{label:`Status`,options:zd,picked:_,setPicked:v}},ye=e=>{let{label:t,options:n,picked:a,setPicked:o}=ve[e],s={variant:`advanced`,size:`md`,dropdown:!0,selectionMode:`multiple`,selected:a.length>0,selectionCount:a.length,onClearSelection:()=>o([])},c=a.length===1?n.find(e=>e.id===a[0])?.label:t;return r?(0,Y.jsx)(i,{...s,"aria-haspopup":`dialog`,"aria-expanded":w===e,onClick:()=>T(e),children:c},e):(0,Y.jsx)(i,{...s,popoverMultiple:!0,popoverLabel:t,popoverItems:n.map(e=>({...e,selected:a.includes(e.id)})),onPopoverSelect:e=>o(B(a,e.id)),children:c},e)},be=w?ve[w]:null,xe=(0,Y.jsx)(Re,{name:`icon-check-line`,size:`base`,decorative:!0}),U=c.length?m.length||_.length||!u.trim()?(0,Y.jsx)(oe,{title:`No leave requests match`,headingLevel:3,size:`sm`,icon:`icon-search-medium-line`,secondaryAction:{label:`Clear filters`,onClick:le},children:`Try another leave type or status.`}):(0,Y.jsx)(oe,{title:`No results for “${u.trim()}”`,headingLevel:3,size:`sm`,icon:`icon-search-medium-line`,secondaryAction:{label:`Clear search`,onClick:()=>d(``)},children:`Search by leave type, reason or date.`}):(0,Y.jsx)(oe,{title:`No leave requests yet`,headingLevel:3,size:`sm`,icon:`icon-calendar-heart-line`,primaryAction:{label:`Request leave`,onClick:()=>I()},children:`Your requests show here with their status.`}),Te=A?(()=>{let e=vl[A.kind],{steps:t,current:n}=qd(A),r=A.status===`Declined`?{primaryAction:{label:`Request again`,onClick:()=>I({...Jd,kind:A.kind,reason:Ud(A)})}}:Hd(A)&&A.start>`2026-09-30`?{secondaryAction:{label:`Cancel request`,onClick:()=>P(A)}}:{};return(0,Y.jsx)(Ce,{type:`standard`,title:e.name,description:A.note,open:!0,onOpenChange:e=>{e||x(null)},...r,children:(0,Y.jsxs)(M,{gap:`lg`,children:[(0,Y.jsxs)(M,{direction:`row`,gap:`md`,justify:`between`,align:`start`,children:[(0,Y.jsx)(We,{size:`md`,label:`Working days`,value:nl(A.days),iconEmoji:e.emoji}),(0,Y.jsx)(Ve,{theme:xl[A.status],background:`subtle`,children:A.status})]}),A.status===`Declined`&&A.reply?(0,Y.jsx)(Se,{theme:`negative`,title:`Declined by ${sl[A.approver].name}`,children:A.reply}):null,(0,Y.jsx)(Je,{divider:!0,items:[{id:`dates`,term:`Dates`,description:Wd(A.start,A.end)},...A.half?[{id:`half`,term:`Half day`,description:Vd[A.half]}]:[],{id:`approver`,term:`Approver`,description:sl[A.approver].name}]}),(0,Y.jsxs)(M,{gap:`sm`,children:[(0,Y.jsx)(V,{level:3,children:`Timeline`}),(0,Y.jsx)(Be,{orientation:`vertical`,"aria-label":`Request timeline`,steps:t,current:n})]})]})})})():void 0;return(0,Y.jsxs)(uu,{module:`time-off`,page:`my-leaves`,onNavigate:N,sidePanel:Te,pageHeader:{title:`My leaves`,description:`Your time off this year, approved by ${Id.name}.`,primary:{label:`Request leave`,onClick:()=>I()}},children:[(0,Y.jsxs)(M,{gap:`xl`,children:[(0,Y.jsxs)(H,{columns:`repeat(auto-fit, minmax(min(100%, 400px), 1fr))`,gap:`md`,children:[(0,Y.jsx)(Ue,{theme:`solid`,color:`neutral`,as:`section`,"aria-labelledby":`${a}-next`,children:(0,Y.jsxs)(M,{gap:`xl`,justify:`between`,height:`fill`,children:[(0,Y.jsxs)(M,{direction:`row`,gap:`sm`,justify:`between`,align:`center`,children:[(0,Y.jsx)(V,{level:2,id:`${a}-next`,textStyle:`Heading/4`,children:k?Ud(k):`No leave planned`}),k?(0,Y.jsx)(Ve,{theme:`inverse`,leadingIcon:!1,children:k.status}):null]}),(0,Y.jsxs)(M,{gap:`2xs`,children:[(0,Y.jsx)(j,{textStyle:`Body/Small/Regular`,tone:`light`,children:k?Kd(k).label:`Annual leave left`}),(0,Y.jsx)(j,{as:`span`,textStyle:`Display/1`,tabularNumbers:!0,children:k?Kd(k).value:nl(O(`annual`).available)}),k?(0,Y.jsxs)(j,{textStyle:`Body/Small/Regular`,tone:`light`,children:[vl[k.kind].name,` · `,Wd(k.start,k.end),` · `,nl(k.days)]}):null]}),(0,Y.jsx)(M,{align:`start`,children:(0,Y.jsx)(f,{level:`tertiary`,onClick:()=>k?x(k.id):I(),children:k?`View request`:`Request leave`})})]})}),(0,Y.jsx)(Ue,{theme:`shadow`,as:`section`,"aria-labelledby":`${a}-balances`,children:(0,Y.jsxs)(M,{gap:`xs`,children:[(0,Y.jsx)(V,{level:2,id:`${a}-balances`,textStyle:`Heading/4`,children:`Days left`}),(0,Y.jsx)(q,{"aria-labelledby":`${a}-balances`,children:Ld.map(e=>{let t=O(e.id),n=t.used+t.planned,r=nl(t.available);return(0,Y.jsx)(s,{title:e.name,leading:(0,Y.jsx)(_e,{theme:`emoji`,emoji:e.emoji,size:`lg`}),trailing:(0,Y.jsx)(j,{as:`span`,textStyle:`Heading/4`,tabularNumbers:!0,children:r}),children:(0,Y.jsxs)(M,{gap:`xs`,children:[(0,Y.jsxs)(M,{direction:`row`,gap:`2xs`,align:`center`,wrap:!0,children:[(0,Y.jsx)(j,{as:`span`,textStyle:`Body/Base/Bold`,children:e.name}),(0,Y.jsx)(j,{as:`span`,textStyle:`Body/Small/Regular`,tone:`light`,children:n?`${n} of ${nl(t.allowance)} booked`:`${nl(t.allowance)} a year`})]}),(0,Y.jsx)(je,{theme:`neutral`,value:n/t.allowance*100,"aria-label":`${e.name}: ${n} of ${nl(t.allowance)} booked`})]})},e.id)})})]})})]}),(0,Y.jsxs)(M,{gap:`md`,children:[(0,Y.jsx)(V,{level:2,textStyle:`Heading/4`,id:a,children:`Requests`}),(0,Y.jsxs)(H,{columns:{mobile:1,desktop:`minmax(0, 240px) 1fr`},gap:`sm`,align:`center`,children:[(0,Y.jsx)(Ke,{"aria-label":`Search leave requests`,placeholder:`Search requests`,value:u,onValueChange:d}),(0,Y.jsxs)(M,{direction:`row`,gap:`xs`,align:`center`,wrap:!r,role:`group`,"aria-label":`Filter requests`,style:r?{overflowX:`auto`}:void 0,children:[ye(`kind`),ye(`status`),ce>=2?(0,Y.jsx)(f,{level:`tertiary`,onClick:le,children:`Clear all`}):null]})]}),r?ae.length?(0,Y.jsxs)(Y.Fragment,{children:[(0,Y.jsx)(j,{textStyle:`Body/Small/Regular`,tone:`base`,children:se}),(0,Y.jsx)(q,{"aria-labelledby":a,children:ae.map(e=>(0,Y.jsx)(s,{title:Ud(e),selected:e.id===b,onClick:()=>x(e.id),caption:`${vl[e.kind].name} · ${Zc(e.start,e.end)}${e.half?` · ${Vd[e.half]}`:``}`,leading:(0,Y.jsx)(_e,{theme:`emoji`,emoji:vl[e.kind].emoji,size:`md`}),trailing:(0,Y.jsxs)(M,{gap:`2xs`,align:`end`,children:[(0,Y.jsx)(j,{as:`span`,textStyle:`Body/Base/Bold`,children:nl(e.days)}),(0,Y.jsx)(Ve,{size:`sm`,theme:xl[e.status],background:`subtle`,children:e.status})]})},e.id))})]}):U:(0,Y.jsx)(o,{"aria-labelledby":a,rows:ae,getRowId:e=>e.id,sort:y,onSortChange:ne,currentRowId:b,onRowClick:e=>x(e.id),empty:U,columns:[{id:`leave`,header:`Leave`,cell:e=>(0,Y.jsx)(fe,{bold:!0,media:(0,Y.jsx)(_e,{theme:`emoji`,emoji:vl[e.kind].emoji,size:`md`}),caption:Ud(e),children:vl[e.kind].name})},{id:`dates`,header:`Dates`,width:`232px`,sortable:!0,cell:e=>(0,Y.jsx)(g,{caption:e.half?Vd[e.half]:void 0,children:Zc(e.start,e.end)})},{id:`days`,header:`Working days`,width:`160px`,align:`right`,sortable:!0,cell:e=>(0,Y.jsx)(g,{children:e.days.toLocaleString(`en-US`)})},{id:`status`,header:`Status`,width:`136px`,cell:e=>(0,Y.jsx)(te,{children:(0,Y.jsx)(Ve,{theme:xl[e.status],background:`subtle`,children:e.status})})}]}),!r&&ae.length?(0,Y.jsx)(j,{textStyle:`Body/Small/Regular`,tone:`base`,children:se}):null]})]}),(0,Y.jsx)(ie,{open:be!==null,onOpenChange:e=>{e||T(null)},title:be?.label??`Filter`,primaryAction:{label:`Show ${W(ae.length,`request`)}`},children:be?(0,Y.jsx)(q,{"aria-label":be.label,children:be.options.map(e=>{let t=be.picked.includes(e.id);return(0,Y.jsx)(s,{title:e.label,leading:e.leading,selected:t,trailing:t?xe:void 0,onClick:()=>be.setPicked(B(be.picked,e.id))},e.id)})}):null}),(0,Y.jsxs)(Me,{open:S,onOpenChange:C,title:`Request leave`,description:`${Id.name} gets it for approval.`,onSubmit:F.handleSubmit,primaryAction:{label:`Send request`},secondaryAction:{label:`Cancel`},children:[(0,Y.jsx)(ee,{label:`Leave type`,options:yl.map(e=>({label:e.name,value:e.id})),helpText:`${nl(R.available)} left of ${R.allowance}${R.pending?` · ${nl(R.pending)} pending`:``}`,...F.selectField(`kind`)}),(0,Y.jsxs)(ke,{legend:`Duration`,kind:`radio`,direction:`row`,helpText:`A morning or an afternoon counts as half a day.`,children:[(0,Y.jsx)(E,{label:`Full days`,...F.radioField(`duration`,`full`)}),(0,Y.jsx)(E,{label:`Morning`,...F.radioField(`duration`,`morning`)}),(0,Y.jsx)(E,{label:`Afternoon`,...F.radioField(`duration`,`afternoon`)})]}),(0,Y.jsxs)(H,{columns:{mobile:1,desktop:2},gap:`md`,align:`start`,children:[(0,Y.jsx)(n,{label:`First day`,...pe,onChange:e=>{pe.onChange(e),L(e.target.value)},onDateChange:e=>{pe.onDateChange(e),e&&L(Yd(e))}}),ge?(0,Y.jsx)(n,{label:`Last day`,readOnly:!0,name:`end`,value:F.values.start}):(0,Y.jsx)(n,{label:`Last day`,...F.dateField(`end`)},F.values.start)]}),z&&z.days>0?z.days>he?(0,Y.jsx)(Se,{theme:`warning`,title:`${nl(z.days-Math.max(he,0))} over your ${me.name.toLowerCase()}`,children:`You have ${nl(Math.max(he,0))} left, counting pending requests. ${me.paid?`Shorten the dates or choose unpaid leave.`:`Shorten the dates or talk to ${Id.name}.`}`}):(0,Y.jsx)(Se,{theme:`neutral`,icon:`icon-calendar-check-line`,title:`${nl(z.days)} of ${me.name.toLowerCase()}`,children:`${z.holidays.length?`${z.holidays.map(e=>e.name).join(` and `)} ${z.holidays.length===1?`doesn't`:`don't`} count. `:``}You'll have ${nl(he-z.days)} left, counting pending requests.`}):null,(0,Y.jsx)(p,{label:`Reason`,placeholder:`Trip to Japan`,autoComplete:`off`,maxLength:120,...F.field(`reason`)})]})]})}var $d=`/**
 * Template: HR · Time off › My leaves. The signed-in person's own time off:
 * - The next leave as the page's one Solid card: the countdown, its dates and a button that opens it.
 * - The balances beside it: each paid leave type with the days left and how much of its allowance is booked.
 * - Every request in a Table with Search, Leave type and Status filters and sortable Dates and Working days. On a phone
 *   the requests become a List and the chips open Bottom Sheets.
 * - A row opens the request in a Side Panel: working days, dates, approver and its timeline. A pending or approved
 *   request that hasn't started can be cancelled (Undo in the Toast); a declined one can be requested again.
 * - Request leave opens a validated ModalForm: leave type, first and last day (DateField and its calendar), full or
 *   half day and a reason. It counts working days without weekends and public holidays, warns when the balance is
 *   short, and the request lands in the table as Pending.
 *
 * Copy it with ./HrShell, ./data and ./assets into your app and replace the sample data. Render it inside your app's
 * <ZenProvider>. Uses only @zen-ds/react components, no custom CSS.
 */
import { useId, useMemo, useState, type ReactNode } from "react";
import {
  Badge,
  BottomSheet,
  Button,
  Card,
  Chip,
  DateField,
  DescriptionList,
  DockIcon,
  EmptyState,
  FormFieldset,
  Grid,
  Heading,
  Icon,
  InlineMessage,
  InputField,
  List,
  ListItem,
  Metric,
  ModalForm,
  plural,
  RadioButton,
  Search,
  SelectField,
  SidePanel,
  Stack,
  Stepper,
  Table,
  TableBadges,
  TableMedia,
  TableText,
  Text,
  useFormState,
  useToast,
  useZen,
  type StepperStep,
  type TableSort,
  ProgressBar,
} from "@zen-ds/react";
import { HrShell, hrModules, type HrNavigate } from "./HrShell";
import {
  currentUser,
  daysFromToday,
  formatDate,
  formatDays,
  formatRange,
  formatRelative,
  holidayDaysOff,
  holidaysIn,
  leaveBalances,
  leaveDays,
  leaveKindList,
  leaveKinds,
  leaveRequests,
  leaveStatuses,
  leaveStatusTheme,
  now,
  people,
  toIsoDay,
  today,
  workingDaysBetween,
  type LeaveKindId,
  type LeaveRequest,
} from "./data";

/* ── Data: the signed-in person's requests; their manager approves them ─────────────────────────────────────── */
const myRequests = leaveRequests.filter((request) => request.person === currentUser.id);
const approver = people[currentUser.manager ?? currentUser.id];
/** Balance tiles for the paid types (unpaid leave is agreed case by case), in two pairs: 4 in a row, 2 × 2 or a
 * phone's single column, never 3 + 1. */
const paidKinds = leaveKindList.filter((kind) => kind.paid);
type FilterOption = { id: string; label: string; leading?: ReactNode };
const kindOptions: FilterOption[] = leaveKindList.map((kind) => ({ id: kind.id, label: kind.name, leading: <DockIcon theme="emoji" emoji={kind.emoji} size="xs" /> }));
const statusOptions: FilterOption[] = leaveStatuses.map((status) => ({ id: status, label: status }));
const sorters: Record<string, (a: LeaveRequest, b: LeaveRequest) => number> = {
  dates: (a, b) => a.start.localeCompare(b.start),
  days: (a, b) => a.days - b.days,
};
const halfLabel = { morning: "Morning", afternoon: "Afternoon" } as const;
const isActive = (request: LeaveRequest) => request.status === "Pending" || request.status === "Approved";

/** The reason as a title: "Trip to Japan." → "Trip to Japan". */
const reasonOf = (request: LeaveRequest) => request.note?.replace(/\\.$/, "") ?? leaveKinds[request.kind].name;
/** "Mon, Oct 19 – Fri, Oct 23, 2026": the detail's dates with weekdays (the year once when both days share it). */
const weekdayRange = (start: string, end: string) => (start === end ? formatDate(start, { weekday: true })
  : \`\${formatDate(start, { weekday: true, year: start.slice(0, 4) !== end.slice(0, 4) })} – \${formatDate(end, { weekday: true })}\`);
/** "in 19 days" · "tomorrow" · "today" · "until Oct 2" (already started). */
function countdown(request: LeaveRequest) {
  const until = daysFromToday(request.start);
  if (until > 1) return \`in \${plural(until, "day")}\`;
  if (until === 1) return "tomorrow";
  return until === 0 ? "today" : \`until \${formatDate(request.end, { year: false })}\`;
}

/** The countdown figure of the next-leave card: "Starts in 19 days" · "Starts tomorrow" · "Ends Fri, Oct 2". */
function startsIn(request: LeaveRequest): { label: string; value: string } {
  const until = daysFromToday(request.start);
  if (until > 1) return { label: "Starts in", value: plural(until, "day") };
  if (until >= 0) return { label: "Starts", value: until ? "Tomorrow" : "Today" };
  return { label: "Ends", value: formatDate(request.end, { weekday: true, year: false }) };
}

/** A request's timeline: submitted → approved (or declined / cancelled) → the time off itself. */
function timelineOf(request: LeaveRequest): { steps: StepperStep[]; current: number } {
  const submitted: StepperStep = { id: "submitted", title: "Submitted", caption: formatRelative(request.submitted) };
  const decided = request.decided ? formatRelative(request.decided) : undefined;
  const who = people[request.approver].name;
  if (request.status === "Declined") return { steps: [submitted, { id: "declined", title: "Declined", caption: \`\${who} · \${decided}\`, error: true }], current: 1 };
  if (request.status === "Cancelled") return { steps: [submitted, { id: "cancelled", title: "Cancelled", caption: \`You · \${decided}\` }], current: 2 };
  const ended = request.end < today;
  const started = request.start < today;
  const approval: StepperStep = request.status === "Approved"
    ? { id: "approval", title: "Approved", caption: \`\${who} · \${decided}\` }
    : { id: "approval", title: "Approval", caption: \`Waiting for \${who}\` };
  const off: StepperStep = { id: "off", title: "Time off", caption: ended ? formatRange(request.start, request.end)
    : started ? \`Until \${formatDate(request.end, { year: false })}\` : \`Starts \${countdown(request)}\` };
  return { steps: [submitted, approval, off], current: request.status === "Pending" ? 1 : ended ? 3 : 2 };
}

/* ── Form helpers: DateField speaks MM/DD/YYYY, the data ISO days ─────────────────────────────────────────────── */
type RequestValues = { kind: string; start: string; end: string; duration: string; reason: string };
const blankRequest: RequestValues = { kind: "annual", start: "", end: "", duration: "full", reason: "" };
const toFieldDate = (date: Date) => \`\${String(date.getMonth() + 1).padStart(2, "0")}/\${String(date.getDate()).padStart(2, "0")}/\${date.getFullYear()}\`;
const fromFieldDate = (text: string) => {
  const match = /^(\\d{1,2})\\/(\\d{1,2})\\/(\\d{4})$/.exec(text.trim());
  if (!match) return null;
  const date = new Date(Number(match[3]), Number(match[1]) - 1, Number(match[2]));
  return date.getMonth() === Number(match[1]) - 1 ? toIsoDay(date) : null;
};
/** What a draft asks for: its days, how many are working days, and the public holidays in it (which don't count). */
function measure(values: RequestValues) {
  const half: LeaveRequest["half"] = values.duration === "morning" || values.duration === "afternoon" ? values.duration : undefined;
  const start = fromFieldDate(values.start);
  const end = half ? start : fromFieldDate(values.end);
  if (!start || !end || end < start) return null;
  const working = workingDaysBetween(start, end, currentUser.country);
  const holidays = holidaysIn(currentUser.country).filter((holiday) => holidayDaysOff(holiday).some((day) => day >= start && day <= end));
  return { start, end, half, working, days: working ? leaveDays(currentUser.id, start, end, half) : 0, holidays };
}

export function HrMyLeavesTemplate() {
  const { toast, dismiss } = useToast();
  const phone = useZen()?.breakpoint === "mobile";
  const tableTitleId = useId();
  const [requests, setRequests] = useState(myRequests);
  const [query, setQuery] = useState("");
  const [kindFilter, setKindFilter] = useState<string[]>([]);
  const [statusFilter, setStatusFilter] = useState<string[]>([]);
  const [sort, setSort] = useState<TableSort | null>({ columnId: "dates", direction: "desc" });
  const [openId, setOpenId] = useState<string | null>(null);
  const [requesting, setRequesting] = useState(false);
  // Phones pick the filters in Bottom Sheets.
  const [sheet, setSheet] = useState<"kind" | "status" | null>(null);

  const balances = leaveBalances(requests);
  const balanceOf = (kind: LeaveKindId) => balances.find((balance) => balance.kind === kind)!;
  // The next leave: the first approved or pending request that hasn't ended.
  const next = requests.filter((request) => isActive(request) && request.end >= today).sort((a, b) => a.start.localeCompare(b.start))[0];

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = requests.filter((request) =>
      (!q || [leaveKinds[request.kind].name, request.note ?? "", request.status, formatRange(request.start, request.end)].some((text) => text.toLowerCase().includes(q)))
      && (!kindFilter.length || kindFilter.includes(request.kind))
      && (!statusFilter.length || statusFilter.includes(request.status)));
    if (!sort) return list;
    const direction = sort.direction === "asc" ? 1 : -1;
    return [...list].sort((a, b) => sorters[sort.columnId](a, b) * direction);
  }, [requests, query, kindFilter, statusFilter, sort]);
  const opened = requests.find((request) => request.id === openId) ?? null;
  // The result count, as on My expenses: "6 requests · 22 days".
  const resultCount = \`\${plural(shown.length, "request")} · \${formatDays(shown.reduce((sum, request) => sum + request.days, 0))}\`;
  const activeFilters = (query.trim() ? 1 : 0) + (kindFilter.length ? 1 : 0) + (statusFilter.length ? 1 : 0);
  const clearFilters = () => { setQuery(""); setKindFilter([]); setStatusFilter([]); };

  const navigate: HrNavigate = (target) => {
    if (target.module === "time-off" && target.page === "my-leaves") return;
    if (target.module === "home") { toast({ title: "Home isn't part of this demo" }); return; }
    const { title, sections } = hrModules[target.module];
    const pages = sections.flatMap((section) => section.items.flatMap((item) => [item, ...(item.children ?? [])]));
    const page = pages.find((item) => item.id === (target.page ?? pages[0]?.id));
    toast({ title: \`\${page?.label ?? title} isn't part of this demo\` });
  };

  /* ── Cancel acts at once, closes the panel and offers Undo ── */
  const update = (id: string, patch: Partial<LeaveRequest>) => setRequests((list) => list.map((request) => (request.id === id ? { ...request, ...patch } : request)));
  const cancel = (request: LeaveRequest) => {
    update(request.id, { status: "Cancelled", decided: now });
    setOpenId(null);
    const toastId = toast({ title: "Leave request cancelled", children: \`\${leaveKinds[request.kind].name} · \${formatRange(request.start, request.end)}\`,
      action: { label: "Undo", onClick: () => { update(request.id, { status: request.status, decided: request.decided }); dismiss(toastId); } } });
  };

  /* ── Request leave: validated, counted in working days, checked against the balance ── */
  const form = useFormState({
    initialValues: blankRequest,
    validate: (values) => {
      const start = fromFieldDate(values.start);
      const end = fromFieldDate(values.end);
      const draft = measure(values);
      const clash = draft && requests.find((request) => isActive(request) && request.start <= draft.end && request.end >= draft.start);
      return {
        ...(!values.start.trim() ? { start: "Enter the first day, like 10/12/2026" }
          : !start ? { start: "Enter the date as MM/DD/YYYY" }
            : clash ? { start: \`You already have leave on \${formatRange(clash.start, clash.end)}\` }
              : draft?.half && !draft.working ? { start: "Pick a working day for a half day" } : {}),
        ...(draft?.half ? {}
          : !values.end.trim() ? { end: "Enter the last day, like 10/14/2026" }
            : !end ? { end: "Enter the date as MM/DD/YYYY" }
              : start && end < start ? { end: "Pick a day on or after the first day" }
                : draft && !draft.working ? { end: "Include at least one working day" } : {}),
        ...(values.reason.trim() ? {} : { reason: "Add a short reason, like Trip to Japan" }),
      };
    },
    onSubmit: (values) => {
      const draft = measure(values)!;
      const request: LeaveRequest = {
        id: \`leave-\${Date.now()}\`, person: currentUser.id, kind: values.kind as LeaveKindId, start: draft.start, end: draft.end, days: draft.days, half: draft.half,
        status: "Pending", submitted: now, approver: approver.id, note: values.reason.trim(),
      };
      setRequests((list) => [request, ...list]);
      clearFilters();
      setRequesting(false);
      const toastId = toast({ title: "Leave request sent", children: \`\${formatDays(draft.days)} · \${formatRange(draft.start, draft.end)}\`,
        action: { label: "View", onClick: () => { dismiss(toastId); setOpenId(request.id); } } });
    },
  });
  const startRequest = (values: RequestValues = blankRequest) => { form.reset(values); setOpenId(null); setRequesting(true); };
  // The last day follows a new first day while it is empty or earlier.
  const startField = form.dateField("start");
  const followStart = (text: string) => {
    const start = fromFieldDate(text);
    const end = fromFieldDate(form.values.end);
    if (start && (!end || end < start)) form.setValue("end", text);
  };
  const pickedKind = leaveKinds[form.values.kind as LeaveKindId];
  const pickedBalance = balanceOf(pickedKind.id);
  const draft = measure(form.values);
  // Days still free once the pending requests are approved.
  const headroom = pickedBalance.available - pickedBalance.pending;
  const halfDay = form.values.duration !== "full";

  /* ── Filters: Chip popovers on a desktop; on a phone each chip opens a Bottom Sheet with the same choices ── */
  const toggle = (list: string[], value: string) => (list.includes(value) ? list.filter((item) => item !== value) : [...list, value]);
  const filters = {
    kind: { label: "Leave type", options: kindOptions, picked: kindFilter, setPicked: setKindFilter },
    status: { label: "Status", options: statusOptions, picked: statusFilter, setPicked: setStatusFilter },
  };
  const filterChip = (id: keyof typeof filters) => {
    const { label, options, picked, setPicked } = filters[id];
    const shared = { variant: "advanced", size: "md", dropdown: true, selectionMode: "multiple", selected: picked.length > 0, selectionCount: picked.length, onClearSelection: () => setPicked([]) } as const;
    const chipLabel = picked.length === 1 ? options.find((option) => option.id === picked[0])?.label : label;
    return phone
      ? <Chip key={id} {...shared} aria-haspopup="dialog" aria-expanded={sheet === id} onClick={() => setSheet(id)}>{chipLabel}</Chip>
      : (
        <Chip key={id} {...shared} popoverMultiple popoverLabel={label} popoverItems={options.map((option) => ({ ...option, selected: picked.includes(option.id) }))}
          onPopoverSelect={(item) => setPicked(toggle(picked, item.id))}>{chipLabel}</Chip>
      );
  };
  const sheetFilter = sheet ? filters[sheet] : null;
  const check = <Icon name="icon-check-line" size="base" decorative />;
  const noRequests = !requests.length
    ? <EmptyState title="No leave requests yet" headingLevel={3} size="sm" icon="icon-calendar-heart-line" primaryAction={{ label: "Request leave", onClick: () => startRequest() }}>Your requests show here with their status.</EmptyState>
    : kindFilter.length || statusFilter.length || !query.trim()
      ? <EmptyState title="No leave requests match" headingLevel={3} size="sm" icon="icon-search-medium-line" secondaryAction={{ label: "Clear filters", onClick: clearFilters }}>Try another leave type or status.</EmptyState>
      : <EmptyState title={\`No results for “\${query.trim()}”\`} headingLevel={3} size="sm" icon="icon-search-medium-line" secondaryAction={{ label: "Clear search", onClick: () => setQuery("") }}>Search by leave type, reason or date.</EmptyState>;
  const panel = opened ? (() => {
    const kind = leaveKinds[opened.kind];
    const { steps, current } = timelineOf(opened);
    // A declined request can be asked again; a pending or approved one can be cancelled until it starts.
    const actions = opened.status === "Declined"
      ? { primaryAction: { label: "Request again", onClick: () => startRequest({ ...blankRequest, kind: opened.kind, reason: reasonOf(opened) }) } }
      : isActive(opened) && opened.start > today ? { secondaryAction: { label: "Cancel request", onClick: () => cancel(opened) } } : {};
    return (
      <SidePanel type="standard" title={kind.name} description={opened.note} open onOpenChange={(open) => { if (!open) setOpenId(null); }} {...actions}>
        <Stack gap="lg">
          <Stack direction="row" gap="md" justify="between" align="start">
            <Metric size="md" label="Working days" value={formatDays(opened.days)} iconEmoji={kind.emoji} />
            <Badge theme={leaveStatusTheme[opened.status]} background="subtle">{opened.status}</Badge>
          </Stack>
          {opened.status === "Declined" && opened.reply ? <InlineMessage theme="negative" title={\`Declined by \${people[opened.approver].name}\`}>{opened.reply}</InlineMessage> : null}
          <DescriptionList divider items={[
            { id: "dates", term: "Dates", description: weekdayRange(opened.start, opened.end) },
            ...(opened.half ? [{ id: "half", term: "Half day", description: halfLabel[opened.half] }] : []),
            { id: "approver", term: "Approver", description: people[opened.approver].name },
          ]} />
          <Stack gap="sm">
            <Heading level={3}>Timeline</Heading>
            <Stepper orientation="vertical" aria-label="Request timeline" steps={steps} current={current} />
          </Stack>
        </Stack>
      </SidePanel>
    );
  })() : undefined;

  return (
    <HrShell module="time-off" page="my-leaves" onNavigate={navigate} sidePanel={panel}
      pageHeader={{ title: "My leaves", description: \`Your time off this year, approved by \${approver.name}.\`, primary: { label: "Request leave", onClick: () => startRequest() } }}>
      <Stack gap="xl">
        {/* Two cards of one height that sit side by side from 816px of room and stack below it. */}
        <Grid columns="repeat(auto-fit, minmax(min(100%, 400px), 1fr))" gap="md">
          {/* With nothing planned the card starts a new request. */}
          <Card theme="solid" color="neutral" as="section" aria-labelledby={\`\${tableTitleId}-next\`}>
            <Stack gap="xl" justify="between" height="fill">
              <Stack direction="row" gap="sm" justify="between" align="center">
                <Heading level={2} id={\`\${tableTitleId}-next\`} textStyle="Heading/4">{next ? reasonOf(next) : "No leave planned"}</Heading>
                {next ? <Badge theme="inverse" leadingIcon={false}>{next.status}</Badge> : null}
              </Stack>
              <Stack gap="2xs">
                <Text textStyle="Body/Small/Regular" tone="light">{next ? startsIn(next).label : "Annual leave left"}</Text>
                <Text as="span" textStyle="Display/1" tabularNumbers>{next ? startsIn(next).value : formatDays(balanceOf("annual").available)}</Text>
                {next ? <Text textStyle="Body/Small/Regular" tone="light">{leaveKinds[next.kind].name} · {weekdayRange(next.start, next.end)} · {formatDays(next.days)}</Text> : null}
              </Stack>
              <Stack align="start">
                <Button level="tertiary" onClick={() => (next ? setOpenId(next.id) : startRequest())}>{next ? "View request" : "Request leave"}</Button>
              </Stack>
            </Stack>
          </Card>

          <Card theme="shadow" as="section" aria-labelledby={\`\${tableTitleId}-balances\`}>
            <Stack gap="xs">
              <Heading level={2} id={\`\${tableTitleId}-balances\`} textStyle="Heading/4">Days left</Heading>
              <List aria-labelledby={\`\${tableTitleId}-balances\`}>
                {paidKinds.map((kind) => {
                  const balance = balanceOf(kind.id);
                  const taken = balance.used + balance.planned;
                  const amountLeft = formatDays(balance.available);
                  return (
                    <ListItem key={kind.id} title={kind.name} leading={<DockIcon theme="emoji" emoji={kind.emoji} size="lg" />}
                      trailing={<Text as="span" textStyle="Heading/4" tabularNumbers>{amountLeft}</Text>}>
                      <Stack gap="xs">
                        <Stack direction="row" gap="2xs" align="center" wrap>
                          <Text as="span" textStyle="Body/Base/Bold">{kind.name}</Text>
                          <Text as="span" textStyle="Body/Small/Regular" tone="light">{taken ? \`\${taken} of \${formatDays(balance.allowance)} booked\` : \`\${formatDays(balance.allowance)} a year\`}</Text>
                        </Stack>
                        <ProgressBar theme="neutral" value={(taken / balance.allowance) * 100} aria-label={\`\${kind.name}: \${taken} of \${formatDays(balance.allowance)} booked\`} />
                      </Stack>
                    </ListItem>
                  );
                })}
              </List>
            </Stack>
          </Card>
        </Grid>

        <Stack gap="md">
          <Heading level={2} textStyle="Heading/4" id={tableTitleId}>Requests</Heading>
          {/* Search fills its column; the filter chips (and Clear all, once two filters are on) share the rest. */}
          <Grid columns={{ mobile: 1, desktop: "minmax(0, 240px) 1fr" }} gap="sm" align="center">
            <Search aria-label="Search leave requests" placeholder="Search requests" value={query} onValueChange={setQuery} />
            {/* On a phone the chips stay on one row that scrolls sideways. */}
            <Stack direction="row" gap="xs" align="center" wrap={!phone} role="group" aria-label="Filter requests" style={phone ? { overflowX: "auto" } : undefined}>
              {filterChip("kind")}
              {filterChip("status")}
              {activeFilters >= 2 ? <Button level="tertiary" onClick={clearFilters}>Clear all</Button> : null}
            </Stack>
          </Grid>

          {phone ? (
            // A phone lists the same requests: the reason, its type and dates, then the working days and status.
            shown.length ? (
              <>
                <Text textStyle="Body/Small/Regular" tone="base">{resultCount}</Text>
                <List aria-labelledby={tableTitleId}>
                  {shown.map((request) => (
                    <ListItem key={request.id} title={reasonOf(request)} selected={request.id === openId} onClick={() => setOpenId(request.id)}
                      caption={\`\${leaveKinds[request.kind].name} · \${formatRange(request.start, request.end)}\${request.half ? \` · \${halfLabel[request.half]}\` : ""}\`}
                      leading={<DockIcon theme="emoji" emoji={leaveKinds[request.kind].emoji} size="md" />}
                      trailing={(
                        <Stack gap="2xs" align="end">
                          <Text as="span" textStyle="Body/Base/Bold">{formatDays(request.days)}</Text>
                          <Badge size="sm" theme={leaveStatusTheme[request.status]} background="subtle">{request.status}</Badge>
                        </Stack>
                      )} />
                  ))}
                </List>
              </>
            ) : noRequests
          ) : (
            // The opened request's row stays selected while its panel is open.
            <Table aria-labelledby={tableTitleId} rows={shown} getRowId={(row) => row.id} sort={sort} onSortChange={setSort} currentRowId={openId} onRowClick={(row) => setOpenId(row.id)}
              empty={noRequests}
              columns={[
                { id: "leave", header: "Leave", cell: (row) => (
                  <TableMedia bold media={<DockIcon theme="emoji" emoji={leaveKinds[row.kind].emoji} size="md" />} caption={reasonOf(row)}>{leaveKinds[row.kind].name}</TableMedia>
                ) },
                { id: "dates", header: "Dates", width: "232px", sortable: true, cell: (row) => <TableText caption={row.half ? halfLabel[row.half] : undefined}>{formatRange(row.start, row.end)}</TableText> },
                { id: "days", header: "Working days", width: "160px", align: "right", sortable: true, cell: (row) => <TableText>{row.days.toLocaleString("en-US")}</TableText> },
                { id: "status", header: "Status", width: "136px", cell: (row) => <TableBadges><Badge theme={leaveStatusTheme[row.status]} background="subtle">{row.status}</Badge></TableBadges> },
              ]} />
          )}
          {!phone && shown.length ? <Text textStyle="Body/Small/Regular" tone="base">{resultCount}</Text> : null}
        </Stack>
      </Stack>

      {/* Phone filters: a multiple choice keeps the sheet open until Show. */}
      <BottomSheet open={sheetFilter !== null} onOpenChange={(open) => { if (!open) setSheet(null); }} title={sheetFilter?.label ?? "Filter"}
        primaryAction={{ label: \`Show \${plural(shown.length, "request")}\` }}>
        {sheetFilter ? (
          <List aria-label={sheetFilter.label}>
            {sheetFilter.options.map((option) => {
              const selected = sheetFilter.picked.includes(option.id);
              return <ListItem key={option.id} title={option.label} leading={option.leading} selected={selected} trailing={selected ? check : undefined} onClick={() => sheetFilter.setPicked(toggle(sheetFilter.picked, option.id))} />;
            })}
          </List>
        ) : null}
      </BottomSheet>

      <ModalForm open={requesting} onOpenChange={setRequesting} title="Request leave" description={\`\${approver.name} gets it for approval.\`}
        onSubmit={form.handleSubmit} primaryAction={{ label: "Send request" }} secondaryAction={{ label: "Cancel" }}>
        <SelectField label="Leave type" options={leaveKindList.map((kind) => ({ label: kind.name, value: kind.id }))}
          helpText={\`\${formatDays(pickedBalance.available)} left of \${pickedBalance.allowance}\${pickedBalance.pending ? \` · \${formatDays(pickedBalance.pending)} pending\` : ""}\`} {...form.selectField("kind")} />
        {/* Duration comes before the dates: a half day has one date, and the modal opens on it instead of a calendar. */}
        <FormFieldset legend="Duration" kind="radio" direction="row" helpText="A morning or an afternoon counts as half a day.">
          <RadioButton label="Full days" {...form.radioField("duration", "full")} />
          <RadioButton label="Morning" {...form.radioField("duration", "morning")} />
          <RadioButton label="Afternoon" {...form.radioField("duration", "afternoon")} />
        </FormFieldset>
        <Grid columns={{ mobile: 1, desktop: 2 }} gap="md" align="start">
          <DateField label="First day" {...startField} onChange={(event) => { startField.onChange(event); followStart(event.target.value); }}
            onDateChange={(date) => { startField.onDateChange(date); if (date) followStart(toFieldDate(date)); }} />
          {/* A half day ends on the day it starts. Otherwise a new first day remounts the last day (key), so its calendar
              opens on the month it moved to. */}
          {halfDay ? <DateField label="Last day" readOnly name="end" value={form.values.start} /> : <DateField key={form.values.start} label="Last day" {...form.dateField("end")} />}
        </Grid>
        {draft && draft.days > 0 ? (
          draft.days > headroom ? (
            <InlineMessage theme="warning" title={\`\${formatDays(draft.days - Math.max(headroom, 0))} over your \${pickedKind.name.toLowerCase()}\`}>
              {\`You have \${formatDays(Math.max(headroom, 0))} left, counting pending requests. \${pickedKind.paid ? "Shorten the dates or choose unpaid leave." : \`Shorten the dates or talk to \${approver.name}.\`}\`}
            </InlineMessage>
          ) : (
            <InlineMessage theme="neutral" icon="icon-calendar-check-line" title={\`\${formatDays(draft.days)} of \${pickedKind.name.toLowerCase()}\`}>
              {\`\${draft.holidays.length ? \`\${draft.holidays.map((holiday) => holiday.name).join(" and ")} \${draft.holidays.length === 1 ? "doesn't" : "don't"} count. \` : ""}You'll have \${formatDays(headroom - draft.days)} left, counting pending requests.\`}
            </InlineMessage>
          )
        ) : null}
        <InputField label="Reason" placeholder="Trip to Japan" autoComplete="off" maxLength={120} {...form.field("reason")} />
      </ModalForm>
    </HrShell>
  );
}
`,ef={annual:{carryOver:5,teams:[]},sick:{carryOver:0,teams:[]},family:{carryOver:0,teams:[]},study:{carryOver:2,teams:[`design`,`engineering`,`product`]},unpaid:{carryOver:0,teams:[]}},tf=[...yl.map(e=>({...e,...ef[e.id]})),{id:`sabbatical`,name:`Sabbatical`,emoji:`🧭`,paid:!0,allowance:20,carryOver:0,teams:[],description:`A month away to recharge, after five years at the studio.`,active:!1}],nf=[[`🏝️`,`Holiday`],[`🤒`,`Illness`],[`🏡`,`Family`],[`📚`,`Study`],[`🧳`,`Travel`],[`🧭`,`Sabbatical`],[`👶`,`Parental`],[`💍`,`Wedding`],[`🕊️`,`Bereavement`],[`🏠`,`Moving house`]].map(([e,t])=>({value:e,label:e,caption:t})),rf=al.map(e=>({id:e.id,label:e.name})),af=[{id:`paid`,label:`Paid`},{id:`unpaid`,label:`Unpaid`}],of=[{id:`active`,label:`Active`},{id:`inactive`,label:`Inactive`}],sf=Vc.slice(0,4),cf=e=>wl.filter(t=>t.kind===e&&t.start.startsWith(sf)).length,lf=e=>{let t=cf(e);return t?`${W(t,`request`)} this year`:`No requests yet`},uf=e=>({label:e.teams.length?e.teams.length===1?il[e.teams[0]].name:`${e.teams.length} teams`:`Everyone`,people:e.teams.length?e.teams.reduce((e,t)=>e+il[t].headcount,0):rl.headcount}),df={name:``,emoji:nf[0].value,description:``,pay:`paid`,allowance:null,carryOver:0,audience:`everyone`,teams:[]},ff=(e,t=e.name)=>({name:t,emoji:e.emoji,description:e.description,pay:e.paid?`paid`:`unpaid`,allowance:e.allowance,carryOver:e.carryOver,audience:e.teams.length?`teams`:`everyone`,teams:[...e.teams]});function pf(){let{toast:e,dismiss:t}=re(),n=we()?.breakpoint===`mobile`,[r,a]=(0,J.useState)(tf),[u,d]=(0,J.useState)(``),[m,h]=(0,J.useState)(null),[_,v]=(0,J.useState)(null),[ee,y]=(0,J.useState)(null),[ne,b]=(0,J.useState)(null),[x,C]=(0,J.useState)(!1),[w,T]=(0,J.useState)(`new`),[D,O]=(0,J.useState)(!1),[k,ae]=(0,J.useState)(null),A=r.find(e=>e.id===w),se=k?cf(k.id):0,le=(0,J.useMemo)(()=>{let e=u.trim().toLowerCase(),t=r.filter(t=>(!e||`${t.name} ${t.description}`.toLowerCase().includes(e))&&(!m||m===`paid`===t.paid)&&(!_||_===`active`===t.active));if(!ne)return t;let n=ne.direction===`asc`?1:-1;return[...t].sort((e,t)=>(ne.columnId===`allowance`?e.allowance-t.allowance:e.name.localeCompare(t.name))*n)},[r,u,m,_,ne]),N=()=>{d(``),h(null),v(null)},ue=+!!u.trim()+ +!!m+ +!!_,P=t=>{if(t.module===`time-off`&&(t.page===`leave-types`||t.page===`configurations`))return;if(t.module===`home`){e({title:`Home isn't part of this demo`});return}let{title:n,sections:r}=nu[t.module],i=r.flatMap(e=>e.items.flatMap(e=>[e,...e.children??[]]));e({title:`${i.find(e=>e.id===t.page)?.label??n} isn't part of this demo`})},I=(e,t)=>a(n=>n.map(n=>n.id===e?{...n,...t}:n)),pe=(n,r,i)=>{let a=e({title:n,children:r,action:{label:`Undo`,onClick:()=>{i(),t(a)}}})},L=(t,n)=>{I(t.id,{active:n}),n?e({title:`${t.name} activated`,children:`Open for new requests`}):pe(`${t.name} deactivated`,`Hidden from new requests`,()=>I(t.id,{active:!0}))},me=t=>{a(e=>e.filter(e=>e.id!==t.id)),O(!1),e({title:`Leave type deleted`,children:t.name})},R=de({initialValues:df,validate:e=>{let t=e.name.trim(),n=r.some(e=>e.id!==w&&e.name.toLowerCase()===t.toLowerCase()),{allowance:i,carryOver:a}=e;return{name:t?n?`Choose another name, ${t} already exists`:void 0:`Enter a name, like Parental leave`,allowance:i===null?`Enter the days per year, like 15`:!Number.isInteger(i)||i<1||i>365?`Use a whole number from 1 to 365`:void 0,carryOver:a===null?`Enter 0 to keep no days`:!Number.isInteger(a)||a<0?`Use a whole number, 0 or more`:i!==null&&a>i?`Use ${i} days or fewer`:void 0,teams:e.audience===`teams`&&!e.teams.length?`Choose at least one team`:void 0}},onSubmit:e=>{let t={name:e.name.trim(),emoji:e.emoji,description:e.description.trim(),paid:e.pay===`paid`,allowance:e.allowance??0,carryOver:e.carryOver??0,teams:e.audience===`teams`?e.teams:[]};if(C(!1),A){let e=A;I(e.id,t),pe(`${t.name} updated`,void 0,()=>I(e.id,e))}else{let e=`type-${Date.now()}`;a(n=>[...n,{id:e,active:!0,...t}]),pe(`${t.name} added`,`${nl(t.allowance)} a year`,()=>a(t=>t.filter(t=>t.id!==e)))}}}),z=(e,t)=>{R.reset(t),T(e),C(!0)},he=R.values.teams.reduce((e,t)=>e+il[t].headcount,0),ge=()=>z(`new`,df),B={pay:{label:`Pay`,options:af,value:m,onChange:h},status:{label:`Status`,options:of,value:_,onChange:v}},V=e=>{let{label:t,options:r,value:a,onChange:o}=B[e],s={variant:`advanced`,size:`md`,dropdown:!0,selected:a!==null,onClearSelection:()=>o(null)},c=r.find(e=>e.id===a)?.label??t;return n?(0,Y.jsx)(i,{...s,"aria-haspopup":`dialog`,"aria-expanded":ee===e,onClick:()=>y(e),children:c},e):(0,Y.jsx)(i,{...s,popoverLabel:t,popoverItems:r.map(e=>({...e,selected:e.id===a})),onPopoverSelect:e=>o(e.id===a?null:e.id),children:c},e)},be=ee?B[ee]:null,xe=(0,Y.jsx)(Re,{name:`icon-check-line`,size:`base`,decorative:!0}),Se=e=>(0,Y.jsx)(ve,{size:n?`lg`:`md`,"aria-label":`${e.name} active`,checked:e.active,onCheckedChange:t=>L(e,t)}),Ce=e=>(0,Y.jsx)(S,{align:`end`,trigger:(0,Y.jsx)(l,{appearance:`flat`,level:`primary`,icon:`icon-dots-horizontal-line`,"aria-label":`Actions for ${e.name}`}),items:[{id:`edit`,label:`Edit`,icon:`icon-edit-01-line`,onSelect:()=>z(e.id,ff(e))},{id:`duplicate`,label:`Duplicate`,icon:`icon-copy-line`,onSelect:()=>z(`new`,ff(e,`${e.name} copy`))},{type:`separator`},{id:`delete`,label:`Delete`,icon:`icon-trash-line`,danger:!0,onSelect:()=>{ae(e),O(!0)}}]}),U=r.length?m||_||!u.trim()?(0,Y.jsx)(oe,{title:`No leave types match`,headingLevel:2,icon:`icon-search-medium-line`,secondaryAction:{label:`Clear filters`,onClick:N},children:`Try another name, pay or status.`}):(0,Y.jsx)(oe,{title:`No results for “${u.trim()}”`,headingLevel:2,icon:`icon-search-medium-line`,secondaryAction:{label:`Clear search`,onClick:()=>d(``)},children:`Search by name or description.`}):(0,Y.jsx)(oe,{title:`No leave types yet`,headingLevel:2,icon:`icon-calendar-heart-line`,primaryAction:{label:`Add leave type`,onClick:ge},children:`Add the kinds of time off people can request.`});return(0,Y.jsxs)(uu,{module:`time-off`,page:`leave-types`,onNavigate:P,pageHeader:{title:`Leave types`,description:`The kinds of time off people can request. Allowances reset every Jan 1.`,primary:{label:`Add leave type`,onClick:ge}},children:[(0,Y.jsxs)(M,{gap:`md`,children:[(0,Y.jsxs)(H,{columns:{mobile:1,desktop:`minmax(0, 240px) 1fr`},gap:`sm`,align:`center`,children:[(0,Y.jsx)(Ke,{"aria-label":`Search leave types`,placeholder:`Search leave types`,value:u,onValueChange:d}),(0,Y.jsxs)(M,{direction:`row`,gap:`xs`,align:`center`,wrap:!n,role:`group`,"aria-label":`Filter leave types`,style:n?{overflowX:`auto`}:void 0,children:[V(`pay`),V(`status`),ue>=2?(0,Y.jsx)(f,{level:`tertiary`,onClick:N,children:`Clear all`}):null]})]}),n?le.length?(0,Y.jsx)(q,{"aria-label":`Leave types`,children:le.map(e=>(0,Y.jsx)(s,{title:e.name,onClick:()=>z(e.id,ff(e)),caption:`${nl(e.allowance)} a year · ${e.paid?`Paid`:`Unpaid`} · ${uf(e).label}`,leading:(0,Y.jsx)(_e,{theme:`emoji`,emoji:e.emoji,size:`md`}),trailing:(0,Y.jsxs)(M,{direction:`row`,gap:`xs`,align:`center`,children:[Se(e),Ce(e)]})},e.id))}):U:(0,Y.jsx)(o,{"aria-label":`Leave types`,rows:le,getRowId:e=>e.id,sort:ne,onSortChange:b,empty:U,onRowClick:e=>z(e.id,ff(e)),columns:[{id:`name`,header:`Leave type`,sortable:!0,cell:e=>(0,Y.jsx)(fe,{bold:!0,media:(0,Y.jsx)(_e,{theme:`emoji`,emoji:e.emoji,size:`md`}),caption:lf(e.id),children:e.name})},{id:`pay`,header:`Pay`,width:`104px`,cell:e=>(0,Y.jsx)(te,{children:(0,Y.jsx)(Ve,{theme:e.paid?`green`:`neutral`,background:`subtle`,leadingIcon:!1,children:e.paid?`Paid`:`Unpaid`})})},{id:`allowance`,header:`Allowance`,width:`136px`,align:`right`,sortable:!0,cell:e=>(0,Y.jsx)(g,{children:nl(e.allowance)})},{id:`carry-over`,header:`Carry-over`,width:`112px`,align:`right`,cell:e=>(0,Y.jsx)(g,{children:e.carryOver?nl(e.carryOver):`None`})},{id:`audience`,header:`Applies to`,width:`144px`,cell:e=>{let t=uf(e);return(0,Y.jsx)(g,{caption:W(t.people,`person`,`people`),children:t.label})}},{id:`active`,header:`Active`,width:`88px`,cell:Se},{id:`actions`,header:(0,Y.jsx)(ye,{children:`Actions`}),width:`64px`,align:`right`,cell:Ce}]}),le.length?(0,Y.jsxs)(j,{textStyle:`Body/Small/Regular`,tone:`base`,children:[W(le.length,`leave type`),` · `,le.filter(e=>e.active).length,` active`]}):null]}),(0,Y.jsxs)(Me,{open:x,onOpenChange:C,onSubmit:R.handleSubmit,title:A?`Edit leave type`:`Add leave type`,description:A?`Changes apply to requests made from now on.`:`People it applies to can request it right away.`,primaryAction:{label:A?`Save changes`:`Add leave type`},secondaryAction:{label:`Cancel`},children:[(0,Y.jsx)(p,{label:`Name`,placeholder:`Parental leave`,autoComplete:`off`,"data-autofocus":``,...R.field(`name`),leading:(0,Y.jsx)(ce,{label:R.values.emoji,dropdown:!0,options:nf,value:R.values.emoji,onValueChange:e=>R.setValue(`emoji`,e),popoverLabel:`Emoji`,align:`start`})}),(0,Y.jsx)(F,{label:`Description`,labelOptional:!0,rows:2,placeholder:`Time with a newborn or a newly adopted child.`,...R.field(`description`)}),(0,Y.jsxs)(ke,{legend:`Pay`,kind:`radio`,direction:`row`,children:[(0,Y.jsx)(E,{label:`Paid`,caption:`Full salary`,...R.radioField(`pay`,`paid`)}),(0,Y.jsx)(E,{label:`Unpaid`,caption:`Deducted from salary`,...R.radioField(`pay`,`unpaid`)})]}),(0,Y.jsxs)(H,{columns:{mobile:1,desktop:2},gap:`md`,align:`start`,children:[(0,Y.jsx)(Xe,{label:`Days per year`,min:1,max:365,placeholder:`15`,...R.numberField(`allowance`)}),(0,Y.jsx)(Xe,{label:`Carry-over`,min:0,max:365,helpText:`Days kept for next year`,...R.numberField(`carryOver`)})]}),(0,Y.jsxs)(ke,{legend:`Applies to`,kind:`radio`,direction:`row`,children:[(0,Y.jsx)(E,{label:`Everyone`,caption:W(rl.headcount,`person`,`people`),...R.radioField(`audience`,`everyone`)}),(0,Y.jsx)(E,{label:`Specific teams`,caption:he?W(he,`person`,`people`):void 0,...R.radioField(`audience`,`teams`)})]}),R.values.audience===`teams`?(0,Y.jsx)(c,{label:`Teams`,options:rf,addLabel:`Add team`,popoverLabel:`Teams`,searchPlaceholder:`Search teams`,...R.autocompleteField(`teams`)}):null]}),(0,Y.jsx)(ie,{open:be!==null,onOpenChange:e=>{e||y(null)},title:be?.label??`Filter`,children:be?(0,Y.jsx)(q,{"aria-label":be.label,children:be.options.map(e=>{let t=e.id===be.value;return(0,Y.jsx)(s,{title:e.label,selected:t,trailing:t?xe:void 0,onClick:()=>{be.onChange(t?null:e.id),y(null)}},e.id)})}):null}),(0,Y.jsx)(Te,{open:D,onOpenChange:O,theme:`negative`,title:k?`Delete “${k.name}”?`:`Delete leave type?`,description:`This removes everyone's balance for it and can't be undone.${se?` Its ${W(se,`request`)} ${se===1?`stays`:`stay`} in people's history.`:``}`,primaryAction:{label:`Delete`,level:`danger`,onClick:()=>{k&&me(k)}},secondaryAction:{label:`Cancel`,autoFocus:!0},tertiaryAction:k?.active?{label:`Deactivate instead`,onClick:()=>{O(!1),L(k,!1)}}:void 0})]})}var mf=`/**
 * Template: HR · Time off › Configurations › Leave types. The HR admin's leave policies:
 * - Every leave type in a Table: its emoji Dock Icon, name and use this year, Paid or Unpaid, the yearly allowance,
 *   the carry-over, who it applies to, and an Active Toggle that takes effect at once (turning one off offers Undo).
 * - Search and the Pay and Status filter chips narrow the table; an Empty State leads back when nothing matches. On a
 *   phone the types become a List (Active and the row menu stay at the end) and the chips open Bottom Sheets.
 * - A row opens the type in a validated ModalForm; Add leave type opens it empty and Duplicate opens it prefilled.
 * - Delete asks first in a negative Dialog, since it can't be undone, and offers Deactivate instead.
 *
 * Copy it with ./HrShell, ./data and ./assets into your app and replace the sample data. Render it inside your app's
 * <ZenProvider>. Uses only @zen-ds/react components, no custom CSS.
 */
import { useMemo, useState } from "react";
import {
  AutocompleteField,
  Badge,
  BottomSheet,
  Button,
  Chip,
  Dialog,
  DockIcon,
  EmptyState,
  FormFieldset,
  Grid,
  Icon,
  IconButton,
  InputField,
  InputLeadingTrailing,
  List,
  ListItem,
  Menu,
  ModalForm,
  NumberField,
  RadioButton,
  Search,
  Stack,
  Table,
  TableBadges,
  TableMedia,
  TableText,
  Text,
  TextAreaField,
  ToggleButton,
  VisuallyHidden,
  plural,
  useFormState,
  useToast,
  useZen,
  type TableSort,
} from "@zen-ds/react";
import { HrShell, hrModules, type HrNavigate } from "./HrShell";
import { formatDays, leaveKindList, leaveRequests, teamList, teams, today, workspace, type LeaveKindId, type TeamId } from "./data";

/* ── Data: the studio's leave types, plus the carry-over and eligibility this page manages ─────────────────────── */
type LeaveType = {
  id: string;
  name: string;
  emoji: string;
  paid: boolean;
  /** Days per year. */
  allowance: number;
  /** Unused days people keep into next year. */
  carryOver: number;
  /** The teams it applies to; empty means everyone. */
  teams: TeamId[];
  description: string;
  active: boolean;
};
const rules: Record<LeaveKindId, Pick<LeaveType, "carryOver" | "teams">> = {
  annual: { carryOver: 5, teams: [] },
  sick: { carryOver: 0, teams: [] },
  family: { carryOver: 0, teams: [] },
  study: { carryOver: 2, teams: ["design", "engineering", "product"] },
  unpaid: { carryOver: 0, teams: [] },
};
const seed: LeaveType[] = [
  ...leaveKindList.map((kind) => ({ ...kind, ...rules[kind.id] })),
  // A policy HR is still drafting: set up, not open for requests yet.
  { id: "sabbatical", name: "Sabbatical", emoji: "🧭", paid: true, allowance: 20, carryOver: 0, teams: [], description: "A month away to recharge, after five years at the studio.", active: false },
];

/** The emoji people see next to the type when they request leave (the field shows the emoji, the list its meaning). */
const emojiOptions = [
  ["🏝️", "Holiday"], ["🤒", "Illness"], ["🏡", "Family"], ["📚", "Study"], ["🧳", "Travel"],
  ["🧭", "Sabbatical"], ["👶", "Parental"], ["💍", "Wedding"], ["🕊️", "Bereavement"], ["🏠", "Moving house"],
].map(([emoji, meaning]) => ({ value: emoji, label: emoji, caption: meaning }));
const teamOptions = teamList.map((team) => ({ id: team.id, label: team.name }));
const payOptions = [{ id: "paid", label: "Paid" }, { id: "unpaid", label: "Unpaid" }];
const statusOptions = [{ id: "active", label: "Active" }, { id: "inactive", label: "Inactive" }];
const thisYear = today.slice(0, 4);

/** How many requests used the type this year: shown under its name and before a delete. */
const requestsThisYear = (id: string) => leaveRequests.filter((request) => request.kind === id && request.start.startsWith(thisYear)).length;
const usageOf = (id: string) => { const count = requestsThisYear(id); return count ? \`\${plural(count, "request")} this year\` : "No requests yet"; };
/** Who it applies to: everyone, one team or a number of teams, with the headcount. */
const audienceOf = (type: LeaveType) => ({
  label: !type.teams.length ? "Everyone" : type.teams.length === 1 ? teams[type.teams[0]].name : \`\${type.teams.length} teams\`,
  people: type.teams.length ? type.teams.reduce((sum, id) => sum + teams[id].headcount, 0) : workspace.headcount,
});

const blank = { name: "", emoji: emojiOptions[0].value, description: "", pay: "paid", allowance: null as number | null, carryOver: 0 as number | null, audience: "everyone", teams: [] as string[] };
type Values = typeof blank;
const valuesOf = (type: LeaveType, name = type.name): Values => ({
  name, emoji: type.emoji, description: type.description, pay: type.paid ? "paid" : "unpaid", allowance: type.allowance, carryOver: type.carryOver,
  audience: type.teams.length ? "teams" : "everyone", teams: [...type.teams],
});

export function HrLeaveTypesTemplate() {
  const { toast, dismiss } = useToast();
  const phone = useZen()?.breakpoint === "mobile";
  const [types, setTypes] = useState(seed);
  const [query, setQuery] = useState("");
  const [pay, setPay] = useState<string | null>(null);
  const [status, setStatus] = useState<string | null>(null);
  // Phones pick Pay and Status in Bottom Sheets.
  const [sheet, setSheet] = useState<"pay" | "status" | null>(null);
  const [sort, setSort] = useState<TableSort | null>(null);
  // What the form and the Dialog show stays set while they animate out; only \`open\` flips.
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState("new"); // "new" or the id of the type being edited
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleting, setDeleting] = useState<LeaveType | null>(null);
  const current = types.find((type) => type.id === editing);
  const deletingUses = deleting ? requestsThisYear(deleting.id) : 0;

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = types.filter((type) =>
      (!q || \`\${type.name} \${type.description}\`.toLowerCase().includes(q))
      && (!pay || (pay === "paid") === type.paid)
      && (!status || (status === "active") === type.active));
    if (!sort) return list;
    const direction = sort.direction === "asc" ? 1 : -1;
    return [...list].sort((a, b) => (sort.columnId === "allowance" ? a.allowance - b.allowance : a.name.localeCompare(b.name)) * direction);
  }, [types, query, pay, status, sort]);
  const clearFilters = () => { setQuery(""); setPay(null); setStatus(null); };
  const activeFilters = (query.trim() ? 1 : 0) + (pay ? 1 : 0) + (status ? 1 : 0);

  const navigate: HrNavigate = (target) => {
    // Configurations only expands in the Sidebar; Leave types is this page.
    if (target.module === "time-off" && (target.page === "leave-types" || target.page === "configurations")) return;
    if (target.module === "home") { toast({ title: "Home isn't part of this demo" }); return; }
    const { title, sections } = hrModules[target.module];
    const pages = sections.flatMap((section) => section.items.flatMap((item) => [item, ...(item.children ?? [])]));
    toast({ title: \`\${pages.find((item) => item.id === target.page)?.label ?? title} isn't part of this demo\` });
  };

  /* ── Changes that apply at once; each can be undone from its Toast (Undo also closes it) ── */
  const update = (id: string, patch: Partial<LeaveType>) => setTypes((list) => list.map((type) => (type.id === id ? { ...type, ...patch } : type)));
  const undoable = (title: string, children: string | undefined, undo: () => void) => {
    const toastId = toast({ title, children, action: { label: "Undo", onClick: () => { undo(); dismiss(toastId); } } });
  };
  const setActive = (type: LeaveType, active: boolean) => {
    update(type.id, { active });
    if (active) toast({ title: \`\${type.name} activated\`, children: "Open for new requests" });
    else undoable(\`\${type.name} deactivated\`, "Hidden from new requests", () => update(type.id, { active: true }));
  };
  const remove = (type: LeaveType) => {
    setTypes((list) => list.filter((item) => item.id !== type.id));
    setDeleteOpen(false);
    toast({ title: "Leave type deleted", children: type.name });
  };

  /* ── Add, duplicate and edit share one validated form ── */
  const form = useFormState({
    initialValues: blank,
    validate: (values) => {
      const name = values.name.trim();
      const taken = types.some((type) => type.id !== editing && type.name.toLowerCase() === name.toLowerCase());
      const { allowance, carryOver } = values;
      return {
        name: !name ? "Enter a name, like Parental leave" : taken ? \`Choose another name, \${name} already exists\` : undefined,
        allowance: allowance === null ? "Enter the days per year, like 15" : !Number.isInteger(allowance) || allowance < 1 || allowance > 365 ? "Use a whole number from 1 to 365" : undefined,
        carryOver: carryOver === null ? "Enter 0 to keep no days" : !Number.isInteger(carryOver) || carryOver < 0 ? "Use a whole number, 0 or more" : allowance !== null && carryOver > allowance ? \`Use \${allowance} days or fewer\` : undefined,
        teams: values.audience === "teams" && !values.teams.length ? "Choose at least one team" : undefined,
      };
    },
    onSubmit: (values) => {
      const next = {
        name: values.name.trim(), emoji: values.emoji, description: values.description.trim(), paid: values.pay === "paid",
        allowance: values.allowance ?? 0, carryOver: values.carryOver ?? 0, teams: values.audience === "teams" ? (values.teams as TeamId[]) : [],
      };
      setFormOpen(false);
      if (current) {
        const before = current;
        update(before.id, next);
        undoable(\`\${next.name} updated\`, undefined, () => update(before.id, before));
      } else {
        const id = \`type-\${Date.now()}\`;
        setTypes((list) => [...list, { id, active: true, ...next }]);
        undoable(\`\${next.name} added\`, \`\${formatDays(next.allowance)} a year\`, () => setTypes((list) => list.filter((type) => type.id !== id)));
      }
    },
  });
  const openForm = (id: string, values: Values) => { form.reset(values); setEditing(id); setFormOpen(true); };
  const pickedPeople = form.values.teams.reduce((sum, id) => sum + teams[id as TeamId].headcount, 0);
  const addType = () => openForm("new", blank);

  /* ── Pay and Status: one choice each; a Chip popover on a desktop, a Bottom Sheet on a phone ── */
  const filters = {
    pay: { label: "Pay", options: payOptions, value: pay, onChange: setPay },
    status: { label: "Status", options: statusOptions, value: status, onChange: setStatus },
  };
  const chip = (id: keyof typeof filters) => {
    const { label, options, value, onChange } = filters[id];
    const shared = { variant: "advanced", size: "md", dropdown: true, selected: value !== null, onClearSelection: () => onChange(null) } as const;
    const chipLabel = options.find((option) => option.id === value)?.label ?? label;
    return phone
      ? <Chip key={id} {...shared} aria-haspopup="dialog" aria-expanded={sheet === id} onClick={() => setSheet(id)}>{chipLabel}</Chip>
      : (
        <Chip key={id} {...shared} popoverLabel={label} popoverItems={options.map((option) => ({ ...option, selected: option.id === value }))}
          onPopoverSelect={(item) => onChange(item.id === value ? null : item.id)}>{chipLabel}</Chip>
      );
  };
  const sheetFilter = sheet ? filters[sheet] : null;
  const check = <Icon name="icon-check-line" size="base" decorative />;

  /* ── A type's controls, shared by the table row and the phone list row ── */
  const activeToggle = (type: LeaveType) => (
    <ToggleButton size={phone ? "lg" : "md"} aria-label={\`\${type.name} active\`} checked={type.active} onCheckedChange={(checked) => setActive(type, checked)} />
  );
  const actionsMenu = (type: LeaveType) => (
    <Menu align="end" trigger={<IconButton appearance="flat" level="primary" icon="icon-dots-horizontal-line" aria-label={\`Actions for \${type.name}\`} />}
      items={[
        { id: "edit", label: "Edit", icon: "icon-edit-01-line", onSelect: () => openForm(type.id, valuesOf(type)) },
        { id: "duplicate", label: "Duplicate", icon: "icon-copy-line", onSelect: () => openForm("new", valuesOf(type, \`\${type.name} copy\`)) },
        { type: "separator" },
        { id: "delete", label: "Delete", icon: "icon-trash-line", danger: true, onSelect: () => { setDeleting(type); setDeleteOpen(true); } },
      ]} />
  );

  const empty = !types.length
    ? <EmptyState title="No leave types yet" headingLevel={2} icon="icon-calendar-heart-line" primaryAction={{ label: "Add leave type", onClick: addType }}>Add the kinds of time off people can request.</EmptyState>
    : pay || status || !query.trim()
      ? <EmptyState title="No leave types match" headingLevel={2} icon="icon-search-medium-line" secondaryAction={{ label: "Clear filters", onClick: clearFilters }}>Try another name, pay or status.</EmptyState>
      : <EmptyState title={\`No results for “\${query.trim()}”\`} headingLevel={2} icon="icon-search-medium-line" secondaryAction={{ label: "Clear search", onClick: () => setQuery("") }}>Search by name or description.</EmptyState>;

  return (
    <HrShell module="time-off" page="leave-types" onNavigate={navigate}
      pageHeader={{ title: "Leave types", description: "The kinds of time off people can request. Allowances reset every Jan 1.", primary: { label: "Add leave type", onClick: addType } }}>
      <Stack gap="md">
        {/* Search fills its column; the filter chips (and Clear all, once two filters are on) share the rest. */}
        <Grid columns={{ mobile: 1, desktop: "minmax(0, 240px) 1fr" }} gap="sm" align="center">
          <Search aria-label="Search leave types" placeholder="Search leave types" value={query} onValueChange={setQuery} />
          {/* On a phone the chips stay on one row that scrolls sideways. */}
          <Stack direction="row" gap="xs" align="center" wrap={!phone} role="group" aria-label="Filter leave types" style={phone ? { overflowX: "auto" } : undefined}>
            {chip("pay")}
            {chip("status")}
            {activeFilters >= 2 ? <Button level="tertiary" onClick={clearFilters}>Clear all</Button> : null}
          </Stack>
        </Grid>

        {phone ? (
          // A phone lists the types: allowance, pay and who it applies to under the name; Active and the menu stay in reach.
          shown.length ? (
            <List aria-label="Leave types">
              {shown.map((type) => (
                <ListItem key={type.id} title={type.name} onClick={() => openForm(type.id, valuesOf(type))}
                  caption={\`\${formatDays(type.allowance)} a year · \${type.paid ? "Paid" : "Unpaid"} · \${audienceOf(type).label}\`}
                  leading={<DockIcon theme="emoji" emoji={type.emoji} size="md" />}
                  trailing={<Stack direction="row" gap="xs" align="center">{activeToggle(type)}{actionsMenu(type)}</Stack>} />
              ))}
            </List>
          ) : empty
        ) : (
          <Table aria-label="Leave types" rows={shown} getRowId={(row) => row.id} sort={sort} onSortChange={setSort} empty={empty}
            onRowClick={(row) => openForm(row.id, valuesOf(row))}
            columns={[
              { id: "name", header: "Leave type", sortable: true, cell: (row) => (
                <TableMedia bold media={<DockIcon theme="emoji" emoji={row.emoji} size="md" />} caption={usageOf(row.id)}>{row.name}</TableMedia>
              ) },
              // Pay is a category, not a status: the Badge drops its status dot.
              { id: "pay", header: "Pay", width: "104px", cell: (row) => (
                <TableBadges><Badge theme={row.paid ? "green" : "neutral"} background="subtle" leadingIcon={false}>{row.paid ? "Paid" : "Unpaid"}</Badge></TableBadges>
              ) },
              { id: "allowance", header: "Allowance", width: "136px", align: "right", sortable: true, cell: (row) => <TableText>{formatDays(row.allowance)}</TableText> },
              { id: "carry-over", header: "Carry-over", width: "112px", align: "right", cell: (row) => <TableText>{row.carryOver ? formatDays(row.carryOver) : "None"}</TableText> },
              { id: "audience", header: "Applies to", width: "144px", cell: (row) => {
                const audience = audienceOf(row);
                return <TableText caption={plural(audience.people, "person", "people")}>{audience.label}</TableText>;
              } },
              { id: "active", header: "Active", width: "88px", cell: activeToggle },
              { id: "actions", header: <VisuallyHidden>Actions</VisuallyHidden>, width: "64px", align: "right", cell: actionsMenu },
            ]} />
        )}

        {shown.length ? <Text textStyle="Body/Small/Regular" tone="base">{plural(shown.length, "leave type")} · {shown.filter((type) => type.active).length} active</Text> : null}
      </Stack>

      <ModalForm open={formOpen} onOpenChange={setFormOpen} onSubmit={form.handleSubmit}
        title={current ? "Edit leave type" : "Add leave type"}
        description={current ? "Changes apply to requests made from now on." : "People it applies to can request it right away."}
        primaryAction={{ label: current ? "Save changes" : "Add leave type" }} secondaryAction={{ label: "Cancel" }}>
        <InputField label="Name" placeholder="Parental leave" autoComplete="off" data-autofocus="" {...form.field("name")}
          leading={<InputLeadingTrailing label={form.values.emoji} dropdown options={emojiOptions} value={form.values.emoji}
            onValueChange={(emoji) => form.setValue("emoji", emoji)} popoverLabel="Emoji" align="start" />} />
        <TextAreaField label="Description" labelOptional rows={2} placeholder="Time with a newborn or a newly adopted child." {...form.field("description")} />
        <FormFieldset legend="Pay" kind="radio" direction="row">
          <RadioButton label="Paid" caption="Full salary" {...form.radioField("pay", "paid")} />
          <RadioButton label="Unpaid" caption="Deducted from salary" {...form.radioField("pay", "unpaid")} />
        </FormFieldset>
        <Grid columns={{ mobile: 1, desktop: 2 }} gap="md" align="start">
          <NumberField label="Days per year" min={1} max={365} placeholder="15" {...form.numberField("allowance")} />
          <NumberField label="Carry-over" min={0} max={365} helpText="Days kept for next year" {...form.numberField("carryOver")} />
        </Grid>
        <FormFieldset legend="Applies to" kind="radio" direction="row">
          <RadioButton label="Everyone" caption={plural(workspace.headcount, "person", "people")} {...form.radioField("audience", "everyone")} />
          <RadioButton label="Specific teams" caption={pickedPeople ? plural(pickedPeople, "person", "people") : undefined} {...form.radioField("audience", "teams")} />
        </FormFieldset>
        {form.values.audience === "teams"
          ? <AutocompleteField label="Teams" options={teamOptions} addLabel="Add team" popoverLabel="Teams" searchPlaceholder="Search teams" {...form.autocompleteField("teams")} />
          : null}
      </ModalForm>

      {/* Phone filters: one choice closes the sheet; picking the chosen one again clears it. */}
      <BottomSheet open={sheetFilter !== null} onOpenChange={(open) => { if (!open) setSheet(null); }} title={sheetFilter?.label ?? "Filter"}>
        {sheetFilter ? (
          <List aria-label={sheetFilter.label}>
            {sheetFilter.options.map((option) => {
              const selected = option.id === sheetFilter.value;
              return <ListItem key={option.id} title={option.label} selected={selected} trailing={selected ? check : undefined}
                onClick={() => { sheetFilter.onChange(selected ? null : option.id); setSheet(null); }} />;
            })}
          </List>
        ) : null}
      </BottomSheet>

      <Dialog open={deleteOpen} onOpenChange={setDeleteOpen} theme="negative"
        title={deleting ? \`Delete “\${deleting.name}”?\` : "Delete leave type?"}
        description={\`This removes everyone's balance for it and can't be undone.\${deletingUses ? \` Its \${plural(deletingUses, "request")} \${deletingUses === 1 ? "stays" : "stay"} in people's history.\` : ""}\`}
        primaryAction={{ label: "Delete", level: "danger", onClick: () => { if (deleting) remove(deleting); } }}
        secondaryAction={{ label: "Cancel", autoFocus: true }}
        tertiaryAction={deleting?.active ? { label: "Deactivate instead", onClick: () => { setDeleteOpen(false); setActive(deleting, false); } } : undefined} />
    </HrShell>
  );
}
`,hf=[`united-states-2026-10-12`,`united-states-2026-11-11`],gf=fl.map(e=>({...e,officeOpen:hf.includes(e.id)})),_f=Kc(Vc).getFullYear(),vf=[_f,_f+1],yf=e=>e.toLowerCase().replace(/\s+/g,`-`),bf=e=>ol.find(t=>yf(t)===e)??ol[0],xf=e=>Kc(e).toLocaleDateString(`en-US`,{weekday:`long`}),Sf=e=>Z(e,{year:!1}),Cf=e=>e.start===e.end?Sf(e.start):`${Sf(e.start)} – ${Sf(e.end)}`,wf=e=>e.start===e.end?xf(e.start):`${xf(e.start)} – ${xf(e.end)}`,Tf=e=>e.officeOpen?0:ml(e).length,Ef=e=>e.inLieu&&e.inLieu>e.end?e.inLieu:e.end,Df=(e,t)=>e.start.localeCompare(t.start),Of=e=>{let t=Yc(e);return t<=0?`Today`:t===1?`Tomorrow`:`In ${t} days`},kf=e=>String(e).padStart(2,`0`),Af=e=>{let t=Kc(e);return`${kf(t.getMonth()+1)}/${kf(t.getDate())}/${t.getFullYear()}`},jf=e=>{let t=/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(e.trim());if(!t)return null;let n=new Date(Number(t[3]),Number(t[1])-1,Number(t[2]));return n.getMonth()===Number(t[1])-1?qc(n):null},Mf=e=>({name:``,country:e,start:``,end:``,closed:!0}),Nf=ol.map(e=>({label:e,value:e}));function Pf(){let{toast:e,dismiss:t}=re(),r=we()?.breakpoint===`mobile`,[a,c]=(0,J.useState)(gf),[u,d]=(0,J.useState)(ol[0]),[f,m]=(0,J.useState)(_f),[h,_]=(0,J.useState)(!1),[y,ne]=(0,J.useState)(null),[b,x]=(0,J.useState)(!1),[C,w]=(0,J.useState)(null),T=dl.find(e=>e.country===u)??dl[0],E=a.filter(e=>e.country===u&&Kc(e.start).getFullYear()===f).sort(Df),D=a.filter(e=>e.country===u&&!e.officeOpen&&Ef(e)>=`2026-09-30`).sort(Df)[0],O=E.filter(e=>!e.officeOpen),k=O.flatMap(e=>ml(e)),ae=k.filter(e=>e<Vc).length,A=cl.filter(e=>e.country===u),se=t=>{if(t.module===`home`){e({title:`Home isn't part of this demo`});return}let{title:n,sections:r}=nu[t.module],i=r.flatMap(e=>e.items.flatMap(e=>[e,...e.children??[]])),a=i.find(e=>e.id===(t.page??i[0]?.id));(t.module!==`time-off`||t.page!==`public-holiday`&&!a?.children?.length)&&e({title:`${a?.label??n} isn't part of this demo`})},ce=(n,r)=>{let i=e=>c(t=>t.map(t=>t.id===n.id?{...t,officeOpen:e}:t));i(r);let a=e({title:`Holiday updated`,children:`The office ${r?`stays open`:`closes`} on ${n.name}`,action:{label:`Undo`,onClick:()=>{i(n.officeOpen),t(a)}}})},le=n=>{c(e=>e.filter(e=>e.id!==n.id));let r=e({title:`Holiday removed`,children:n.name,action:{label:`Undo`,onClick:()=>{c(e=>[...e,n]),t(r)}}})},N=de({initialValues:Mf(ol[0]),validate:e=>{let t=jf(e.start),n=e.end.trim()?jf(e.end):t,r=t&&n?a.find(r=>r.id!==y&&r.country===e.country&&r.start<=n&&r.end>=t):void 0;return{...e.name.trim()?{}:{name:`Enter the holiday's name, like Mid-Autumn Festival`},...t?vf.includes(Kc(t).getFullYear())?r?{start:`${r.name} is already on ${Sf(r.start)}`}:{}:{start:`Pick a day in ${vf[0]} or ${vf[1]}`}:{start:`Enter the date as MM/DD/YYYY`},...e.end.trim()&&!n?{end:`Enter the date as MM/DD/YYYY`}:t&&n&&n<t?{end:`Pick the first day or a later one`}:{}}},onSubmit:t=>{let n=jf(t.start)??`2026-09-30`,r=t.end.trim()&&jf(t.end)||n,i=t.country,o=a.find(e=>e.id===y),s=o&&o.country===i&&o.start===n&&o.end===r,l={id:o?.id??`${yf(i)}-${n}-${Date.now()}`,country:i,name:t.name.trim(),start:n,end:r,inLieu:s?o.inLieu:void 0,officeOpen:!t.closed};c(e=>o?e.map(e=>e.id===o.id?l:e):[...e,l]),d(i),m(Kc(n).getFullYear()),_(!1),e({title:o?`Holiday updated`:`Holiday added`,children:`${l.name} · ${Z(n,{weekday:!0})}`})}}),F=e=>{ne(e?.id??null),N.reset(e?{name:e.name,country:e.country,start:Af(e.start),end:e.end===e.start?``:Af(e.end),closed:!e.officeOpen}:Mf(u)),_(!0)},I=e=>[{id:`edit`,label:`Edit holiday`,icon:`icon-edit-02-line`,run:()=>F(e)},...ml(e).length?[{id:`office`,label:e.officeOpen?`Close office`:`Keep office open`,icon:`icon-building-02-line`,run:()=>ce(e,!e.officeOpen)}]:[],{id:`remove`,label:`Remove holiday`,icon:`icon-trash-line`,danger:!0,run:()=>le(e)}],fe=e=>I(e).flatMap(({id:e,label:t,icon:n,danger:r,run:i})=>{let a={id:e,label:t,icon:n,danger:r,onSelect:i};return r?[{type:`separator`},a]:[a]}),pe=(e,t)=>e.officeOpen?(0,Y.jsx)(Ve,{size:t,theme:`neutral`,background:`subtle`,children:`Office open`}):(0,Y.jsx)(Ve,{size:t,theme:`blue`,background:`subtle`,children:`Office closed`}),L=(0,Y.jsxs)(oe,{title:`No holidays in ${f} yet`,headingLevel:3,icon:`icon-calendar-line`,primaryAction:{label:`Add holiday`,onClick:()=>F()},children:[`Add the days people in `,u,` take off.`]}),R=r?(0,Y.jsx)(i,{variant:`advanced`,size:`md`,dropdown:!0,"aria-label":`Year, ${f}`,"aria-haspopup":`dialog`,"aria-expanded":b,onClick:()=>x(!0),children:String(f)}):(0,Y.jsx)(i,{variant:`advanced`,size:`md`,dropdown:!0,"aria-label":`Year, ${f}`,popoverLabel:`Year`,popoverItems:vf.map(e=>({id:String(e),label:String(e),selected:e===f})),onPopoverSelect:e=>m(Number(e.id)),children:String(f)}),z=(0,Y.jsx)(ue,{"aria-label":`Holiday calendars`,idPrefix:`hr-holidays`,value:yf(u),onValueChange:e=>d(bf(e)),items:dl.map(e=>({id:yf(e.country),label:e.country,icon:(0,Y.jsx)(P,{name:e.country,size:`sm`})}))});return(0,Y.jsxs)(uu,{module:`time-off`,page:`public-holiday`,onNavigate:se,pageHeader:{title:`Public holidays`,description:`Everyone gets their country's public holidays, and leave requests skip them.`,meta:R,primary:{label:`Add holiday`,onClick:()=>F()},tabs:z},children:[(0,Y.jsx)(qe,{idPrefix:`hr-holidays`,id:yf(u),children:(0,Y.jsxs)(M,{gap:`xl`,children:[(0,Y.jsxs)(H,{columns:`repeat(auto-fit, minmax(min(100%, 400px), 1fr))`,gap:`md`,children:[(0,Y.jsx)(Ue,{theme:`solid`,color:`neutral`,as:`section`,"aria-labelledby":`hr-holidays-next`,children:(0,Y.jsxs)(M,{gap:`xl`,justify:`between`,height:`fill`,children:[(0,Y.jsxs)(M,{direction:`row`,gap:`sm`,justify:`between`,align:`center`,children:[(0,Y.jsx)(V,{level:2,id:`hr-holidays-next`,textStyle:`Body/Base/Bold`,children:D?D.name:`Next holiday`}),D?(0,Y.jsx)(Ve,{theme:`inverse`,leadingIcon:!1,children:Of(D.start)}):null]}),(0,Y.jsxs)(M,{gap:`2xs`,children:[(0,Y.jsx)(j,{as:`span`,textStyle:`Display/1`,tabularNumbers:!0,children:D?Z(D.start,{year:Kc(D.start).getFullYear()!==_f}):`None`}),(0,Y.jsx)(j,{textStyle:`Body/Small/Regular`,tone:`light`,children:D?`${wf(D)} · ${Tf(D)?`${nl(Tf(D))} off`:`no extra day off`} in ${u}`:`Add the next one for ${u}.`})]})]})}),(0,Y.jsxs)(H,{columns:`repeat(auto-fit, minmax(min(100%, 200px), 1fr))`,gap:`md`,children:[(0,Y.jsx)(Ue,{theme:`shadow`,as:`section`,"aria-labelledby":`hr-holidays-days`,children:(0,Y.jsxs)(M,{gap:`xl`,justify:`between`,height:`fill`,children:[(0,Y.jsxs)(V,{level:2,id:`hr-holidays-days`,textStyle:`Body/Base/Bold`,children:[`Days off in `,f]}),(0,Y.jsxs)(M,{gap:`xs`,children:[(0,Y.jsx)(j,{as:`span`,textStyle:`Heading/1`,tabularNumbers:!0,children:nl(k.length)}),(0,Y.jsx)(je,{theme:`neutral`,value:k.length?ae/k.length*100:0,"aria-label":`${ae} of ${nl(k.length)} off are behind us`}),(0,Y.jsx)(j,{textStyle:`Body/Small/Regular`,tone:`light`,children:`${W(O.length,`holiday`)} · ${nl(k.length-ae)} to come`})]})]})}),(0,Y.jsx)(Ue,{theme:`shadow`,as:`section`,"aria-labelledby":`hr-holidays-people`,children:(0,Y.jsxs)(M,{gap:`xl`,justify:`between`,height:`fill`,children:[(0,Y.jsx)(V,{level:2,id:`hr-holidays-people`,textStyle:`Body/Base/Bold`,children:`Who gets them`}),(0,Y.jsxs)(M,{gap:`xs`,children:[(0,Y.jsx)(v,{size:`md`,items:A.slice(0,3).map(e=>ul(e))}),(0,Y.jsx)(j,{textStyle:`Body/Small/Regular`,tone:`light`,children:`${W(T.headcount,`person`,`people`)} · ${T.region}`})]})]})})]})]}),(0,Y.jsxs)(M,{gap:`md`,children:[(0,Y.jsxs)(V,{level:2,textStyle:`Heading/4`,id:`hr-holidays-title`,children:[`Holidays in `,f]}),r?E.length?(0,Y.jsx)(q,{"aria-labelledby":`hr-holidays-title`,children:E.map(e=>(0,Y.jsx)(s,{title:e.name,selected:C?.id===e.id,onClick:()=>w(e),caption:[`${Cf(e)} · ${wf(e)}`,e.inLieu&&!e.officeOpen?`Day in lieu on ${Z(e.inLieu,{year:!1,weekday:!0})}`:``].filter(Boolean).join(` · `),trailing:(0,Y.jsxs)(M,{gap:`2xs`,align:`end`,children:[(0,Y.jsx)(j,{as:`span`,textStyle:`Body/Base/Bold`,children:nl(Tf(e))}),pe(e,`sm`)]})},e.id))}):L:(0,Y.jsx)(o,{"aria-labelledby":`hr-holidays-title`,rows:E,getRowId:e=>e.id,onRowClick:e=>F(e),empty:L,columns:[{id:`date`,header:`Date`,width:`168px`,cell:e=>(0,Y.jsx)(g,{caption:wf(e),children:Cf(e)})},{id:`name`,header:`Holiday`,cell:e=>(0,Y.jsx)(g,{bold:!0,caption:e.inLieu&&!e.officeOpen?`Day in lieu on ${Z(e.inLieu,{year:!1,weekday:!0})}`:void 0,children:e.name})},{id:`days`,header:`Days off`,width:`112px`,align:`right`,cell:e=>(0,Y.jsx)(g,{children:nl(Tf(e))})},{id:`status`,header:`Status`,width:`240px`,cell:e=>(0,Y.jsxs)(te,{children:[pe(e),e.id===D?.id?(0,Y.jsx)(Ve,{theme:`accent`,background:`subtle`,children:`Next`}):null]})},{id:`actions`,header:(0,Y.jsx)(ye,{children:`Actions`}),width:`72px`,align:`right`,cell:e=>(0,Y.jsx)(me,{children:(0,Y.jsx)(S,{align:`end`,items:fe(e),trigger:(0,Y.jsx)(l,{appearance:`flat`,level:`primary`,icon:`icon-dots-horizontal-line`,"aria-label":`Actions for ${e.name}`})})})}]})]})]})}),(0,Y.jsxs)(Me,{open:h,onOpenChange:_,title:y?`Edit holiday`:`Add holiday`,onSubmit:N.handleSubmit,primaryAction:{label:y?`Save changes`:`Add holiday`},secondaryAction:{label:`Cancel`},children:[(0,Y.jsx)(p,{label:`Name`,placeholder:`Mid-Autumn Festival`,autoComplete:`off`,"data-autofocus":``,...N.field(`name`)}),(0,Y.jsx)(ee,{label:`Country`,options:Nf,...N.selectField(`country`)}),(0,Y.jsxs)(H,{columns:{mobile:1,desktop:2},gap:`md`,align:`start`,children:[(0,Y.jsx)(n,{label:`First day`,...N.dateField(`start`)}),(0,Y.jsx)(n,{label:`Last day`,labelOptional:!0,helpText:`For holidays longer than a day`,...N.dateField(`end`)})]}),(0,Y.jsx)(Fe,{label:`Close the office`,caption:`People get the day off without using leave`,...N.checkboxField(`closed`)})]}),(0,Y.jsx)(ie,{open:b,onOpenChange:x,title:`Year`,children:(0,Y.jsx)(q,{"aria-label":`Year`,children:vf.map(e=>(0,Y.jsx)(s,{title:String(e),selected:e===f,trailing:e===f?(0,Y.jsx)(Re,{name:`icon-check-line`,size:`base`,decorative:!0}):void 0,onClick:()=>{m(e),x(!1)}},e))})}),(0,Y.jsx)(ie,{type:`action`,open:C!==null,onOpenChange:e=>{e||w(null)},title:C?.name??`Holiday`,items:C?I(C).map(({id:e,label:t,icon:n,danger:r})=>({id:e,label:t,icon:n,destructive:r})):[],onSelect:e=>{let t=C?I(C).find(t=>t.id===e.id):void 0;w(null),t?.run()}})]})}var Ff=`/**
 * Template: HR · Time off › Configurations › Public holidays. The public holidays of each country people work in:
 * - Tabs switch the calendar (Vietnam, Singapore, United States, United Kingdom, Germany, each with its Flag); the year
 *   chip beside the title switches between this year and the next one, which HR fills in before it starts.
 * - The next holiday as the page's one Solid card (also marked Next in the table), then the working days off in the year,
 *   with how many are behind, and the people who follow the calendar.
 * - The table lists each holiday's date and weekday, name, working days off and whether the office closes. A row opens
 *   the holiday to edit; its ⋯ menu also keeps the office open (or closes it again) and removes it; changes offer Undo
 *   in a Toast. A phone lists the holidays instead: a row opens the same actions in a Bottom Sheet, and the year chip
 *   opens its choices in one too.
 * - Add holiday opens a validated ModalForm whose dates are typed or picked in the calendar; the holiday lands in its
 *   calendar and year.
 *
 * Copy it with ./HrShell, ./data and ./assets into your app and replace the sample data. Render it inside your app's
 * <ZenProvider>. Uses only @zen-ds/react components, no custom CSS.
 */
import { useState } from "react";
import {
  Badge,
  BottomSheet,
  Checkbox,
  Chip,
  DateField,
  EmptyState,
  Flag,
  Grid,
  Heading,
  Icon,
  IconButton,
  InputField,
  List,
  ListItem,
  Menu,
  ModalForm,
  SelectField,
  Stack,
  Table,
  TableActions,
  TableBadges,
  TableText,
  TabPanel,
  Tabs,
  Text,
  VisuallyHidden,
  useFormState,
  useToast,
  useZen,
  type IconName,
  type MenuEntry,
  AvatarStack,
  Card,
  ProgressBar,
  plural,
} from "@zen-ds/react";
import { HrShell, hrModules, type HrNavigate } from "./HrShell";
import {
  avatarOf,
  daysFromToday,
  formatDate,
  formatDays,
  holidayCalendars,
  holidayCountries,
  holidayDaysOff,
  personList,
  publicHolidays,
  toDate,
  toIsoDay,
  today,
  type HolidayCountry,
  type PublicHoliday,
} from "./data";

/* ── Data: the five calendars and their holidays; the office stays open on the ones the studio works through ──── */
type Holiday = PublicHoliday & { officeOpen: boolean };
/** Most US private employers keep Columbus Day and Veterans Day as working days. */
const workedThrough = ["united-states-2026-10-12", "united-states-2026-11-11"];
const seed: Holiday[] = publicHolidays.map((item) => ({ ...item, officeOpen: workedThrough.includes(item.id) }));
const thisYear = toDate(today).getFullYear();
const years = [thisYear, thisYear + 1];
const slug = (country: string) => country.toLowerCase().replace(/\\s+/g, "-");
const countryOf = (id: string) => holidayCountries.find((country) => slug(country) === id) ?? holidayCountries[0];

/* ── Helpers: the table's words for a holiday ─────────────────────────────────────────────────────────────────── */
const weekdayOf = (day: string) => toDate(day).toLocaleDateString("en-US", { weekday: "long" });
const shortDay = (day: string) => formatDate(day, { year: false });
const dateOf = (item: Holiday) => (item.start === item.end ? shortDay(item.start) : \`\${shortDay(item.start)} – \${shortDay(item.end)}\`);
const weekdaysOf = (item: Holiday) => (item.start === item.end ? weekdayOf(item.start) : \`\${weekdayOf(item.start)} – \${weekdayOf(item.end)}\`);
/** Working days off: none when the office stays open; a weekend holiday counts its day in lieu. */
const daysOffOf = (item: Holiday) => (item.officeOpen ? 0 : holidayDaysOff(item).length);
/** The last day a holiday keeps people off (its day in lieu can come after it). */
const lastDayOf = (item: Holiday) => (item.inLieu && item.inLieu > item.end ? item.inLieu : item.end);
const byStart = (a: Holiday, b: Holiday) => a.start.localeCompare(b.start);
const whenOf = (day: string) => { const gap = daysFromToday(day); return gap <= 0 ? "Today" : gap === 1 ? "Tomorrow" : \`In \${gap} days\`; };

/* ── Form helpers: DateField speaks MM/DD/YYYY, the data ISO days ─────────────────────────────────────────────── */
type HolidayValues = { name: string; country: string; start: string; end: string; closed: boolean };
const pad = (value: number) => String(value).padStart(2, "0");
const toFieldDate = (day: string) => { const date = toDate(day); return \`\${pad(date.getMonth() + 1)}/\${pad(date.getDate())}/\${date.getFullYear()}\`; };
const fromFieldDate = (text: string) => {
  const match = /^(\\d{1,2})\\/(\\d{1,2})\\/(\\d{4})$/.exec(text.trim());
  if (!match) return null;
  const date = new Date(Number(match[3]), Number(match[1]) - 1, Number(match[2]));
  return date.getMonth() === Number(match[1]) - 1 ? toIsoDay(date) : null;
};
const blankHoliday = (country: HolidayCountry): HolidayValues => ({ name: "", country, start: "", end: "", closed: true });
const countryOptions = holidayCountries.map((country) => ({ label: country, value: country }));

export function HrPublicHolidayTemplate() {
  const { toast, dismiss } = useToast();
  const phone = useZen()?.breakpoint === "mobile";
  const [holidays, setHolidays] = useState(seed);
  const [country, setCountry] = useState<HolidayCountry>(holidayCountries[0]);
  const [year, setYear] = useState(thisYear);
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  // Phone: the year chip and a holiday row open Bottom Sheets (popovers and the ⋯ column are for pointers).
  const [yearSheet, setYearSheet] = useState(false);
  const [acting, setActing] = useState<Holiday | null>(null);

  const calendar = holidayCalendars.find((item) => item.country === country) ?? holidayCalendars[0];
  const rows = holidays.filter((item) => item.country === country && toDate(item.start).getFullYear() === year).sort(byStart);
  // The next holiday the office observes, from today on (it may sit in next year's list).
  const next = holidays.filter((item) => item.country === country && !item.officeOpen && lastDayOf(item) >= today).sort(byStart)[0];
  const observed = rows.filter((item) => !item.officeOpen);
  const daysOff = observed.flatMap((item) => holidayDaysOff(item));
  const daysPast = daysOff.filter((day) => day < today).length;
  /** The faces of the calendar; \`headcount\` counts everyone on it. */
  const followers = personList.filter((person) => person.country === country);

  const navigate: HrNavigate = (target) => {
    if (target.module === "home") { toast({ title: "Home isn't part of this demo" }); return; }
    const { title, sections } = hrModules[target.module];
    const pages = sections.flatMap((section) => section.items.flatMap((item) => [item, ...(item.children ?? [])]));
    const page = pages.find((item) => item.id === (target.page ?? pages[0]?.id));
    // This page, or the Configurations group, which only expands in the Sidebar.
    if (target.module === "time-off" && (target.page === "public-holiday" || page?.children?.length)) return;
    toast({ title: \`\${page?.label ?? title} isn't part of this demo\` });
  };

  /* ── Row actions: each change shows at once and offers Undo (the Toast closes once it's used) ── */
  const setOfficeOpen = (item: Holiday, officeOpen: boolean) => {
    const apply = (open: boolean) => setHolidays((list) => list.map((entry) => (entry.id === item.id ? { ...entry, officeOpen: open } : entry)));
    apply(officeOpen);
    const id = toast({ title: "Holiday updated", children: \`The office \${officeOpen ? "stays open" : "closes"} on \${item.name}\`, action: { label: "Undo", onClick: () => { apply(item.officeOpen); dismiss(id); } } });
  };
  const remove = (item: Holiday) => {
    setHolidays((list) => list.filter((entry) => entry.id !== item.id));
    const id = toast({ title: "Holiday removed", children: item.name, action: { label: "Undo", onClick: () => { setHolidays((list) => [...list, item]); dismiss(id); } } });
  };

  /* ── Add or edit a holiday ── */
  const form = useFormState({
    initialValues: blankHoliday(holidayCountries[0]),
    validate: (values) => {
      const start = fromFieldDate(values.start);
      const end = values.end.trim() ? fromFieldDate(values.end) : start;
      // Two holidays of one calendar can't share a day.
      const clash = start && end ? holidays.find((item) => item.id !== editingId && item.country === values.country && item.start <= end && item.end >= start) : undefined;
      return {
        ...(values.name.trim() ? {} : { name: "Enter the holiday's name, like Mid-Autumn Festival" }),
        ...(!start ? { start: "Enter the date as MM/DD/YYYY" }
          : !years.includes(toDate(start).getFullYear()) ? { start: \`Pick a day in \${years[0]} or \${years[1]}\` }
          : clash ? { start: \`\${clash.name} is already on \${shortDay(clash.start)}\` } : {}),
        ...(values.end.trim() && !end ? { end: "Enter the date as MM/DD/YYYY" } : start && end && end < start ? { end: "Pick the first day or a later one" } : {}),
      };
    },
    onSubmit: (values) => {
      const start = fromFieldDate(values.start) ?? today;
      const end = (values.end.trim() && fromFieldDate(values.end)) || start;
      const target = values.country as HolidayCountry;
      const previous = holidays.find((item) => item.id === editingId);
      // A day in lieu only belongs to the dates it was set for.
      const sameDays = previous && previous.country === target && previous.start === start && previous.end === end;
      const holiday: Holiday = { id: previous?.id ?? \`\${slug(target)}-\${start}-\${Date.now()}\`, country: target, name: values.name.trim(), start, end, inLieu: sameDays ? previous.inLieu : undefined, officeOpen: !values.closed };
      setHolidays((list) => (previous ? list.map((item) => (item.id === previous.id ? holiday : item)) : [...list, holiday]));
      setCountry(target);
      setYear(toDate(start).getFullYear());
      setFormOpen(false);
      toast({ title: previous ? "Holiday updated" : "Holiday added", children: \`\${holiday.name} · \${formatDate(start, { weekday: true })}\` });
    },
  });
  const openForm = (item?: Holiday) => {
    setEditingId(item?.id ?? null);
    form.reset(item
      ? { name: item.name, country: item.country, start: toFieldDate(item.start), end: item.end === item.start ? "" : toFieldDate(item.end), closed: !item.officeOpen }
      : blankHoliday(country));
    setFormOpen(true);
  };

  /** A holiday's actions: its ⋯ Menu on desktop, its action Bottom Sheet on a phone. */
  const actionsOf = (item: Holiday): Array<{ id: string; label: string; icon: IconName; danger?: boolean; run: () => void }> => [
    { id: "edit", label: "Edit holiday", icon: "icon-edit-02-line", run: () => openForm(item) },
    // A weekend holiday without a day in lieu closes nothing, so there is no office to keep open.
    ...(holidayDaysOff(item).length ? [{ id: "office", label: item.officeOpen ? "Close office" : "Keep office open", icon: "icon-building-02-line" as IconName, run: () => setOfficeOpen(item, !item.officeOpen) }] : []),
    { id: "remove", label: "Remove holiday", icon: "icon-trash-line", danger: true, run: () => remove(item) },
  ];
  const rowActions = (item: Holiday): MenuEntry[] => actionsOf(item).flatMap(({ id, label, icon, danger, run }): MenuEntry[] => {
    const entry: MenuEntry = { id, label, icon, danger, onSelect: run };
    return danger ? [{ type: "separator" }, entry] : [entry];
  });
  const officeBadge = (item: Holiday, size?: "sm") => (item.officeOpen
    ? <Badge size={size} theme="neutral" background="subtle">Office open</Badge>
    : <Badge size={size} theme="blue" background="subtle">Office closed</Badge>);
  const empty = (
    <EmptyState title={\`No holidays in \${year} yet\`} headingLevel={3} icon="icon-calendar-line"
      primaryAction={{ label: "Add holiday", onClick: () => openForm() }}>
      Add the days people in {country} take off.
    </EmptyState>
  );

  // The year beside the title: a Chip popover on a desktop, a Bottom Sheet on a phone.
  const yearChip = phone ? (
    <Chip variant="advanced" size="md" dropdown aria-label={\`Year, \${year}\`} aria-haspopup="dialog" aria-expanded={yearSheet} onClick={() => setYearSheet(true)}>
      {String(year)}
    </Chip>
  ) : (
    <Chip variant="advanced" size="md" dropdown aria-label={\`Year, \${year}\`} popoverLabel="Year"
      popoverItems={years.map((option) => ({ id: String(option), label: String(option), selected: option === year }))}
      onPopoverSelect={(item) => setYear(Number(item.id))}>
      {String(year)}
    </Chip>
  );
  // One calendar per office country: the header's Sections on a desktop, the TopNavigation's control bar on a phone.
  const calendars = (
    <Tabs aria-label="Holiday calendars" idPrefix="hr-holidays" value={slug(country)} onValueChange={(id) => setCountry(countryOf(id))}
      items={holidayCalendars.map((item) => ({ id: slug(item.country), label: item.country, icon: <Flag name={item.country} size="sm" /> }))} />
  );

  return (
    <HrShell module="time-off" page="public-holiday" onNavigate={navigate}
      pageHeader={{ title: "Public holidays", description: "Everyone gets their country's public holidays, and leave requests skip them.",
        meta: yearChip, primary: { label: "Add holiday", onClick: () => openForm() }, tabs: calendars }}>
      <TabPanel idPrefix="hr-holidays" id={slug(country)}>
        <Stack gap="xl">
          <Grid columns="repeat(auto-fit, minmax(min(100%, 400px), 1fr))" gap="md">
            <Card theme="solid" color="neutral" as="section" aria-labelledby="hr-holidays-next">
              <Stack gap="xl" justify="between" height="fill">
                <Stack direction="row" gap="sm" justify="between" align="center">
                  <Heading level={2} id="hr-holidays-next" textStyle="Body/Base/Bold">{next ? next.name : "Next holiday"}</Heading>
                  {next ? <Badge theme="inverse" leadingIcon={false}>{whenOf(next.start)}</Badge> : null}
                </Stack>
                <Stack gap="2xs">
                  <Text as="span" textStyle="Display/1" tabularNumbers>{next ? formatDate(next.start, { year: toDate(next.start).getFullYear() !== thisYear }) : "None"}</Text>
                  <Text textStyle="Body/Small/Regular" tone="light">{next ? \`\${weekdaysOf(next)} · \${daysOffOf(next) ? \`\${formatDays(daysOffOf(next))} off\` : "no extra day off"} in \${country}\` : \`Add the next one for \${country}.\`}</Text>
                </Stack>
              </Stack>
            </Card>
            <Grid columns="repeat(auto-fit, minmax(min(100%, 200px), 1fr))" gap="md">
              <Card theme="shadow" as="section" aria-labelledby="hr-holidays-days">
                <Stack gap="xl" justify="between" height="fill">
                  <Heading level={2} id="hr-holidays-days" textStyle="Body/Base/Bold">Days off in {year}</Heading>
                  <Stack gap="xs">
                    <Text as="span" textStyle="Heading/1" tabularNumbers>{formatDays(daysOff.length)}</Text>
                    <ProgressBar theme="neutral" value={daysOff.length ? (daysPast / daysOff.length) * 100 : 0} aria-label={\`\${daysPast} of \${formatDays(daysOff.length)} off are behind us\`} />
                    <Text textStyle="Body/Small/Regular" tone="light">{\`\${plural(observed.length, "holiday")} · \${formatDays(daysOff.length - daysPast)} to come\`}</Text>
                  </Stack>
                </Stack>
              </Card>
              <Card theme="shadow" as="section" aria-labelledby="hr-holidays-people">
                <Stack gap="xl" justify="between" height="fill">
                  <Heading level={2} id="hr-holidays-people" textStyle="Body/Base/Bold">Who gets them</Heading>
                  <Stack gap="xs">
                    <AvatarStack size="md" items={followers.slice(0, 3).map((person) => avatarOf(person))} />
                    <Text textStyle="Body/Small/Regular" tone="light">{\`\${plural(calendar.headcount, "person", "people")} · \${calendar.region}\`}</Text>
                  </Stack>
                </Stack>
              </Card>
            </Grid>
          </Grid>

          <Stack gap="md">
            <Heading level={2} textStyle="Heading/4" id="hr-holidays-title">Holidays in {year}</Heading>
            {phone ? (
              // Phone: the same holidays as a List (date in the caption, days off over the office badge).
              rows.length ? (
                <List aria-labelledby="hr-holidays-title">
                  {rows.map((row) => (
                    <ListItem key={row.id} title={row.name} selected={acting?.id === row.id} onClick={() => setActing(row)}
                      caption={[\`\${dateOf(row)} · \${weekdaysOf(row)}\`, row.inLieu && !row.officeOpen ? \`Day in lieu on \${formatDate(row.inLieu, { year: false, weekday: true })}\` : ""].filter(Boolean).join(" · ")}
                      trailing={(
                        <Stack gap="2xs" align="end">
                          <Text as="span" textStyle="Body/Base/Bold">{formatDays(daysOffOf(row))}</Text>
                          {officeBadge(row, "sm")}
                        </Stack>
                      )} />
                  ))}
                </List>
              ) : empty
            ) : (
              <Table aria-labelledby="hr-holidays-title" rows={rows} getRowId={(row) => row.id} onRowClick={(row) => openForm(row)} empty={empty}
                columns={[
                  { id: "date", header: "Date", width: "168px", cell: (row) => <TableText caption={weekdaysOf(row)}>{dateOf(row)}</TableText> },
                  { id: "name", header: "Holiday", cell: (row) => <TableText bold caption={row.inLieu && !row.officeOpen ? \`Day in lieu on \${formatDate(row.inLieu, { year: false, weekday: true })}\` : undefined}>{row.name}</TableText> },
                  { id: "days", header: "Days off", width: "112px", align: "right", cell: (row) => <TableText>{formatDays(daysOffOf(row))}</TableText> },
                  // The office badge leads, so it lines up in every row; the next holiday adds Next after it.
                  { id: "status", header: "Status", width: "240px", cell: (row) => (
                    <TableBadges>
                      {officeBadge(row)}
                      {row.id === next?.id ? <Badge theme="accent" background="subtle">Next</Badge> : null}
                    </TableBadges>
                  ) },
                  { id: "actions", header: <VisuallyHidden>Actions</VisuallyHidden>, width: "72px", align: "right", cell: (row) => (
                    <TableActions>
                      <Menu align="end" items={rowActions(row)}
                        trigger={<IconButton appearance="flat" level="primary" icon="icon-dots-horizontal-line" aria-label={\`Actions for \${row.name}\`} />} />
                    </TableActions>
                  ) },
                ]} />
            )}
          </Stack>
        </Stack>
      </TabPanel>

      <ModalForm open={formOpen} onOpenChange={setFormOpen} title={editingId ? "Edit holiday" : "Add holiday"}
        onSubmit={form.handleSubmit} primaryAction={{ label: editingId ? "Save changes" : "Add holiday" }} secondaryAction={{ label: "Cancel" }}>
        <InputField label="Name" placeholder="Mid-Autumn Festival" autoComplete="off" data-autofocus="" {...form.field("name")} />
        <SelectField label="Country" options={countryOptions} {...form.selectField("country")} />
        <Grid columns={{ mobile: 1, desktop: 2 }} gap="md" align="start">
          <DateField label="First day" {...form.dateField("start")} />
          <DateField label="Last day" labelOptional helpText="For holidays longer than a day" {...form.dateField("end")} />
        </Grid>
        <Checkbox label="Close the office" caption="People get the day off without using leave" {...form.checkboxField("closed")} />
      </ModalForm>

      {/* Phone: one year to pick (the sheet closes on the pick), and a holiday's actions. */}
      <BottomSheet open={yearSheet} onOpenChange={setYearSheet} title="Year">
        <List aria-label="Year">
          {years.map((option) => (
            <ListItem key={option} title={String(option)} selected={option === year} trailing={option === year ? <Icon name="icon-check-line" size="base" decorative /> : undefined}
              onClick={() => { setYear(option); setYearSheet(false); }} />
          ))}
        </List>
      </BottomSheet>
      <BottomSheet type="action" open={acting !== null} onOpenChange={(open) => { if (!open) setActing(null); }} title={acting?.name ?? "Holiday"}
        items={acting ? actionsOf(acting).map(({ id, label, icon, danger }) => ({ id, label, icon, destructive: danger })) : []}
        onSelect={(item) => { const action = acting ? actionsOf(acting).find((entry) => entry.id === item.id) : undefined; setActing(null); action?.run(); }} />
    </HrShell>
  );
}
`,If=(e,t)=>t.map(([t,n],r)=>({id:`${e}-${r+1}`,label:t,done:n})),Lf={"PD-142":If(`PD-142`,[[`Map the current seven steps`,!0],[`Merge the account and profile steps`,!0],[`Move identity checks after sign-up`,!1],[`Prototype the four-step flow`,!1]]),"PD-138":If(`PD-138`,[[`Data cells and headers`,!0],[`Hover and selected rows`,!0],[`Empty and loading rows`,!1]]),"PD-140":If(`PD-140`,[[`Success state`,!0],[`Pending state`,!0],[`Failed state with retry`,!0]]),"PD-136":If(`PD-136`,[[`Loading loop`,!0],[`Success tick`,!1],[`Error shake`,!1]]),"DEV-311":If(`DEV-311`,[[`Reproduce in Safari 18`,!0],[`Keep focus inside the open calendar`,!1],[`Return focus to the field on close`,!1]]),"MKT-58":If(`MKT-58`,[[`Outline the story`,!0],[`Collect launch numbers from Hana`,!0],[`First draft`,!1],[`Review with Alex`,!1]])},Rf=Wl.map(e=>({...e,checklist:Lf[e.id]??[]})),zf=[ll,...cl.filter(e=>e.id!==ll.id)],Bf={Low:0,Medium:1,High:2,Urgent:3},Vf={due:(e,t)=>e.due.localeCompare(t.due),priority:(e,t)=>Bf[e.priority]-Bf[t.priority]},Hf=[{id:`list`,label:`List`,leading:`icon-list-line`},{id:`board`,label:`Board`,leading:`icon-kanban-chart-square-03-line`}],Uf=Ll.map(e=>({label:e,value:e})),Wf=Vl.map(e=>({label:e,value:e})),Gf=Il.map(e=>({label:e.name,value:e.id})),Kf=Il.map(e=>e.name),qf=(e,t)=>e.includes(t)?e.filter(e=>e!==t):[...e,t],Jf=({status:e})=>(0,Y.jsx)(K,{value:Bl[e],theme:Rl[e],decorative:!0}),Yf=({status:e})=>(0,Y.jsx)(d,{status:zl[e],children:e}),Xf=({priority:e,size:t=`base`,named:n=!1})=>(0,Y.jsx)(Re,{name:Hl[e].icon,size:t,tone:Hl[e].tone,title:n?`${e} priority`:void 0,decorative:!n}),Zf=({ids:e})=>e.length?(0,Y.jsx)(v,{size:`xs`,background:`subtle`,max:3,showMore:!0,items:e.map(e=>ul(sl[e]))}):null,Qf=e=>(0,Y.jsx)(L,{size:`2xs`,background:`subtle`,...ul(e),alt:``,children:e.photo?void 0:e.initials[0]}),$f=zf.map(e=>({id:e.id,label:e.name,leading:Qf(e)})),ep=({value:e,onValueChange:t,error:n})=>(0,Y.jsx)(c,{label:`Assignees`,options:$f,value:e,onValueChange:e=>t(e),error:n,addLabel:`Add person`,popoverLabel:`People`,searchPlaceholder:`Search people`});function tp(e){if(e.status===`Done`)return null;let t=Yc(e.due);return t<0?{text:`${W(-t,`day`)} overdue`,overdue:!0}:t===0?{text:`Today`,overdue:!1}:t===1?{text:`Tomorrow`,overdue:!1}:null}var np=e=>String(e).padStart(2,`0`),rp=e=>{let t=Kc(e);return`${np(t.getMonth()+1)}/${np(t.getDate())}/${t.getFullYear()}`},ip=e=>{let t=/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(e.trim());if(!t)return null;let n=new Date(Number(t[3]),Number(t[1])-1,Number(t[2]));return n.getMonth()===Number(t[1])-1?qc(n):null},ap={title:``,space:`product-design`,project:Fl[`product-design`].projects[0],status:`To do`,priority:`Medium`,assignees:[ll.id],due:``,description:``};function op(){let{toast:e,dismiss:t}=re(),r=we()?.breakpoint===`mobile`,a=(0,J.useRef)(null),c=(0,J.useRef)(null),u=(0,J.useRef)(null),[d,m]=(0,J.useState)(null);(0,J.useEffect)(()=>{if(d===null)return;m(null);let e=d?document.querySelector(`[data-task="${d}"]`):null;((e?.matches(`button, [tabindex]`)?e:e?.querySelector(`.zen-list-item__wrapper, button`))??(d?document.querySelector(`[aria-label="Actions for ${d}"]`):null)??u.current)?.focus()},[d]);let[h,_]=(0,J.useState)(Rf),[v,y]=(0,J.useState)(`list`),[ne,b]=(0,J.useState)(``),[x,C]=(0,J.useState)([]),[w,T]=(0,J.useState)([]),[E,D]=(0,J.useState)([]),[O,k]=(0,J.useState)(null),[A,se]=(0,J.useState)({columnId:`due`,direction:`asc`}),[ce,le]=(0,J.useState)([]),[N,ue]=(0,J.useState)(null),[P,I]=(0,J.useState)(!1),[pe,R]=(0,J.useState)(null),[z,he]=(0,J.useState)(null),[B,_e]=(0,J.useState)(null),[ve,xe]=(0,J.useState)(!1),[Se,U]=(0,J.useState)(``),Te=(0,J.useMemo)(()=>{let e=ne.trim().toLowerCase(),t=h.filter(t=>(!e||[t.title,t.id,t.project,...t.assignees.map(e=>sl[e].name)].some(t=>t.toLowerCase().includes(e)))&&(!x.length||t.assignees.some(e=>x.includes(e)))&&(!w.length||w.includes(t.priority))&&(!E.length||E.includes(t.space))),n=A?Vf[A.columnId]:void 0;if(!A||!n)return t;let r=A.direction===`asc`?1:-1;return[...t].sort((e,t)=>n(e,t)*r)},[h,ne,x,w,E,A]),Ee=e=>Te.filter(t=>t.status===e),G=h.find(e=>e.id===N)??null,De=[ne.trim(),x.length,w.length,E.length].filter(Boolean).length,K=()=>{b(``),C([]),T([]),D([]),a.current?.focus()},Oe=()=>{b(``),a.current?.focus()},ke=({module:t,page:n})=>{if(t===`workbench`&&n===`tasks`)return;if(t===`workbench`&&n?.startsWith(`space-`)){let t=n.slice(6);t in Fl?D([t]):e({title:`No tasks in this space yet`});return}if(t===`home`){e({title:`Home isn't part of this demo`});return}let{title:r,sections:i}=nu[t],a=i.flatMap(e=>e.items.flatMap(e=>[e,...e.children??[]]));e({title:`${a.find(e=>e.id===(n??a[0]?.id))?.label??r} isn't part of this demo`})},Ae=(e,t)=>_(n=>n.map(n=>n.id===e?{...n,updated:Hc,...t}:n)),Ne=(n,r)=>{if(n.status===r)return;Ae(n.id,{status:r});let i=e({title:`Task moved`,children:`${n.id} · ${r}`,action:{label:`Undo`,onClick:()=>{Ae(n.id,{status:n.status,updated:n.updated}),t(i)}}})},Pe=n=>{let r=h.findIndex(e=>e.id===n.id),i=Ee(n.status),a=i.findIndex(e=>e.id===n.id);_(e=>e.filter(e=>e.id!==n.id)),N===n.id&&ue(null),m((i[a+1]??i[a-1])?.id??``);let o=e({title:`Task deleted`,children:`${n.id} · ${n.title}`,action:{label:`Undo`,onClick:()=>{_(e=>[...e.slice(0,r),n,...e.slice(r)]),m(n.id),t(o)}}})},Ie=e=>{ue(e),_e(null),xe(!1),U(``)},Le=e=>{let t=Se.trim();if(!t){c.current?.focus();return}Ae(e.id,{checklist:[...e.checklist,{id:`${e.id}-${Date.now()}`,label:t,done:!1}]}),U(``)},ze=de({initialValues:ap,validate:e=>{let t=ip(e.due);return{...e.title.trim()?{}:{title:`Name the task, like Review the pricing page`},...e.due.trim()?t?t<`2026-09-30`?{due:`Pick today or a later day`}:{}:{due:`Enter the date as MM/DD/YYYY`}:{due:`Pick a due date`}}},onSubmit:n=>{let r=Fl[n.space],i=Math.max(0,...h.filter(e=>e.space===r.id).map(e=>Number(e.id.split(`-`)[1])))+1,a={id:`${r.key}-${i}`,title:n.title.trim(),space:r.id,project:n.project,status:n.status,priority:n.priority,assignees:n.assignees,reporter:ll.id,due:ip(n.due)??`2026-09-30`,labels:[],description:n.description.trim(),updated:Hc,checklist:[]};_(e=>[a,...e]),I(!1);let o=e({title:`Task created`,children:`${a.id} · ${a.status}`,action:{label:`View`,onClick:()=>{Ie(a.id),t(o)}}})}}),Be=(e={})=>{ze.reset({...ap,...e}),ue(null),I(!0)},He=Fl[ze.values.space],We={Assignee:{options:zf.map(e=>({id:e.id,label:e.name,caption:e.id===ll.id?`You`:e.role,leading:(0,Y.jsx)(L,{size:`sm`,background:`subtle`,...ul(e),alt:``}),theme:`avatar-small`})),picked:x,setPicked:C},Priority:{options:Vl.map(e=>({id:e,label:e,leading:(0,Y.jsx)(Xf,{priority:e})})),picked:w,setPicked:T},Space:{options:Il.map(e=>({id:e.id,label:e.name,caption:e.key})),picked:E,setPicked:D}},Ge=e=>{let{options:t,picked:n,setPicked:a}=We[e],o=n.length===1?String(t.find(e=>e.id===n[0])?.label??e):e,s={variant:`advanced`,size:`md`,dropdown:!0,selectionMode:`multiple`,selected:n.length>0,selectionCount:n.length,onClearSelection:()=>a([])};return r?(0,Y.jsx)(i,{...s,"aria-haspopup":`dialog`,"aria-expanded":O===e,onClick:()=>k(e),children:o},e):(0,Y.jsx)(i,{...s,popoverMultiple:!0,popoverLabel:e,popoverItems:t.map(e=>({...e,selected:n.includes(e.id)})),onPopoverSelect:e=>a(qf(n,e.id)),children:o},e)},qe=(0,Y.jsxs)(H,{columns:{mobile:1,desktop:`minmax(0, 240px) minmax(0, 1fr) auto`},gap:`sm`,align:`start`,children:[(0,Y.jsx)(Ke,{ref:a,"aria-label":`Search tasks`,placeholder:`Search tasks`,value:ne,onValueChange:b}),(0,Y.jsxs)(M,{direction:`row`,gap:`xs`,align:`center`,wrap:!r,paddingY:r?`2xs`:void 0,style:r?{overflowX:`auto`}:void 0,children:[Ge(`Assignee`),Ge(`Priority`),Ge(`Space`),De>=2?(0,Y.jsx)(f,{level:`tertiary`,onClick:K,children:`Clear all`}):null]}),(0,Y.jsx)(ae,{"aria-label":`Task view`,options:Hf,value:v,onValueChange:e=>y(e),fullWidth:r})]}),Ye=ne.trim()&&!x.length&&!w.length&&!E.length?(0,Y.jsx)(oe,{title:`No results for “${ne.trim()}”`,headingLevel:2,icon:`icon-search-medium-line`,secondaryAction:{label:`Clear search`,onClick:Oe},children:`Search by title, key, project or assignee.`}):(0,Y.jsx)(oe,{title:`No tasks match`,headingLevel:2,icon:`icon-search-medium-line`,secondaryAction:{label:`Clear filters`,onClick:K},children:`Try another assignee, priority or space.`}),Xe=[{id:`task`,header:`Task`,cell:e=>(0,Y.jsx)(g,{bold:!0,caption:`${e.id} · ${e.project}`,children:e.title})},{id:`assignees`,header:`Assignees`,width:`112px`,cell:e=>(0,Y.jsx)(Zf,{ids:e.assignees})},{id:`due`,header:`Due date`,width:`144px`,sortable:!0,cell:e=>{let t=tp(e);return(0,Y.jsx)(g,{caption:t?.text,children:t?.overdue?(0,Y.jsx)(j,{as:`span`,tone:`negative`,children:Z(e.due)}):Z(e.due)})}},{id:`priority`,header:`Priority`,width:`128px`,sortable:!0,cell:e=>(0,Y.jsx)(fe,{bold:!1,media:(0,Y.jsx)(Xf,{priority:e.priority}),children:e.priority})},{id:`status`,header:`Status`,width:`152px`,cell:e=>(0,Y.jsx)(te,{children:(0,Y.jsx)(Yf,{status:e.status})})},{id:`actions`,header:(0,Y.jsx)(ye,{children:`Actions`}),width:`56px`,align:`right`,cell:e=>(0,Y.jsx)(me,{children:(0,Y.jsx)(S,{align:`end`,trigger:(0,Y.jsx)(l,{appearance:`flat`,level:`primary`,size:`md`,icon:`icon-dots-horizontal-line`,"aria-label":`Actions for ${e.id}`}),items:[{type:`group`,label:`Move to`,items:Ll.filter(t=>t!==e.status).map(t=>({id:`move-${t}`,label:t,onSelect:()=>Ne(e,t)}))},{type:`separator`},{id:`delete`,label:`Delete task`,danger:!0,onSelect:()=>Pe(e)}]})})}],Ze=(0,Y.jsx)(M,{gap:`xl`,children:Ll.map(e=>{let t=Ee(e);if(!t.length)return null;let n=!ce.includes(e),i=`hr-tasks-group-${e.replace(/\s+/g,`-`).toLowerCase()}`;return(0,Y.jsxs)(M,{gap:`xs`,children:[(0,Y.jsxs)(M,{direction:`row`,gap:`xs`,align:`center`,children:[(0,Y.jsx)(l,{appearance:`flat`,level:`primary`,size:r?`md`:`sm`,icon:n?`icon-chevron-down-01-line`:`icon-chevron-right-01-line`,"aria-label":`${n?`Collapse`:`Expand`} ${e}`,"aria-expanded":n,onClick:()=>le(t=>n?[...t,e]:t.filter(t=>t!==e))}),(0,Y.jsx)(Jf,{status:e}),(0,Y.jsx)(V,{level:2,textStyle:`Heading/4`,id:i,children:e}),(0,Y.jsx)(be,{theme:`neutral`,background:`subtle`,value:t.length})]}),n?r?(0,Y.jsx)(q,{"aria-labelledby":i,children:t.map(e=>{let t=tp(e);return(0,Y.jsx)(s,{"data-task":e.id,title:e.title,caption:`${e.id} · ${t?.text??Z(e.due,{year:!1})} · ${e.priority} priority`,trailing:(0,Y.jsx)(Zf,{ids:e.assignees}),selected:e.id===N,onClick:()=>Ie(e.id)},e.id)})}):(0,Y.jsx)(o,{"aria-labelledby":i,rows:t,getRowId:e=>e.id,columns:Xe,sort:A,onSortChange:se,currentRowId:N,onRowClick:e=>Ie(e.id)}):null]},e)})}),Qe=e=>({onDragOver:t=>{pe&&(t.preventDefault(),t.dataTransfer.dropEffect=`move`,he(e))},onDragLeave:e=>{e.currentTarget.contains(e.relatedTarget)||he(null)},onDrop:t=>{t.preventDefault();let n=h.find(e=>e.id===pe);n&&Ne(n,e),R(null),he(null)}}),$e=e=>{let t=tp(e);return(0,Y.jsx)(Ue,{"data-task":e.id,as:`article`,spacing:`sm`,selected:e.id===N,onClick:()=>Ie(e.id),draggable:!0,onDragStart:t=>{t.dataTransfer.setData(`text/plain`,e.id),t.dataTransfer.effectAllowed=`move`,R(e.id)},onDragEnd:()=>{R(null),he(null)},children:(0,Y.jsxs)(M,{gap:`sm`,children:[(0,Y.jsx)(V,{level:3,textStyle:`Heading/Subheading`,truncate:2,children:e.title}),e.labels.length?(0,Y.jsx)(M,{direction:`row`,gap:`2xs`,wrap:!0,children:e.labels.slice(0,2).map(e=>(0,Y.jsx)(Ve,{size:`sm`,theme:Ul[e],background:`subtle`,leadingIcon:!1,children:e},e))}):null,(0,Y.jsxs)(M,{direction:`row`,gap:`xs`,align:`center`,justify:`between`,wrap:!0,children:[(0,Y.jsxs)(M,{direction:`row`,gap:`2xs`,align:`center`,children:[(0,Y.jsx)(j,{as:`span`,tone:t?.overdue?`negative`:`light`,children:(0,Y.jsx)(Re,{name:`icon-calendar-line`,size:`sm`,decorative:!0})}),(0,Y.jsx)(j,{as:`span`,textStyle:`Body/Small/Regular`,tone:t?.overdue?`negative`:`base`,children:t&&!t.overdue?t.text:Z(e.due,{year:!1})}),t?.overdue?(0,Y.jsx)(ye,{children:`, overdue`}):null]}),(0,Y.jsxs)(M,{direction:`row`,gap:`xs`,align:`center`,children:[(0,Y.jsx)(Xf,{priority:e.priority,size:`sm`,named:!0}),(0,Y.jsx)(Zf,{ids:e.assignees})]})]})]})},e.id)},et=(0,Y.jsx)(ge,{style:r?void 0:{overflowX:`auto`},children:(0,Y.jsx)(H,{columns:{mobile:1,tablet:`repeat(4, minmax(200px, 1fr))`,desktop:`repeat(4, minmax(200px, 1fr))`},gap:`sm`,align:`start`,children:Ll.map(e=>{let t=Ee(e),n=`hr-tasks-column-${e.replace(/\s+/g,`-`).toLowerCase()}`;return(0,Y.jsx)(ge,{as:`section`,"aria-labelledby":n,surface:z===e?`subtle`:`pale`,radius:`xl`,padding:`xs`,...Qe(e),children:(0,Y.jsxs)(M,{gap:`xs`,children:[(0,Y.jsxs)(M,{direction:`row`,gap:`xs`,align:`center`,paddingX:`xs`,paddingY:`2xs`,children:[(0,Y.jsx)(Jf,{status:e}),(0,Y.jsx)(V,{level:2,textStyle:`Heading/4`,id:n,children:e}),t.length?(0,Y.jsx)(be,{theme:`neutral`,background:`subtle`,value:t.length}):null]}),t.map($e),(0,Y.jsx)(f,{appearance:`flat`,level:`primary`,startIcon:`icon-plus-line`,onClick:()=>Be({status:e}),children:`Add task`})]})},e)})})}),tt=ve&&B!==null&&!ip(B)?`Enter the date as MM/DD/YYYY`:void 0,nt=G?(()=>{let e=Fl[G.space],t=G.checklist.filter(e=>e.done).length,r=G.status===`Done`?{label:`Reopen task`,level:`tertiary`,onClick:()=>Ne(G,`To do`)}:{label:`Mark as done`,onClick:()=>Ne(G,`Done`)};return(0,Y.jsx)(Ce,{type:`standard`,title:G.title,description:`${G.id} · ${e.name} · ${G.project}`,open:!0,onOpenChange:e=>{e||ue(null)},primaryAction:r,secondaryAction:{label:`Delete task`,level:`danger-secondary`,onClick:()=>Pe(G)},children:(0,Y.jsxs)(M,{gap:`xl`,children:[(0,Y.jsxs)(M,{gap:`md`,children:[(0,Y.jsxs)(H,{columns:2,gap:`md`,align:`start`,children:[(0,Y.jsx)(ee,{label:`Status`,options:Uf,value:G.status,onValueChange:e=>Ne(G,e)}),(0,Y.jsx)(ee,{label:`Priority`,options:Wf,value:G.priority,onValueChange:e=>Ae(G.id,{priority:e})})]}),(0,Y.jsx)(ep,{value:G.assignees,onValueChange:e=>Ae(G.id,{assignees:e})}),(0,Y.jsx)(n,{label:`Due date`,value:B??rp(G.due),error:tt,onBlur:()=>xe(!0),onValueChange:e=>{_e(e);let t=ip(e);t&&Ae(G.id,{due:t})}}),(0,Y.jsx)(F,{label:`Description`,placeholder:`What done looks like`,rows:3,value:G.description,onValueChange:e=>Ae(G.id,{description:e})})]}),(0,Y.jsxs)(M,{gap:`sm`,children:[(0,Y.jsxs)(M,{direction:`row`,gap:`sm`,align:`center`,justify:`between`,children:[(0,Y.jsx)(V,{level:3,children:`Checklist`}),G.checklist.length?(0,Y.jsxs)(j,{as:`span`,textStyle:`Body/Small/Regular`,tone:`base`,children:[t,` of `,G.checklist.length,` done`]}):null]}),G.checklist.length?(0,Y.jsx)(je,{value:Math.round(t/G.checklist.length*100),theme:t===G.checklist.length?`status`:`neutral`,"aria-label":`Checklist progress`}):null,G.checklist.map(e=>(0,Y.jsx)(Fe,{label:e.label,checked:e.done,onCheckedChange:t=>Ae(G.id,{checklist:G.checklist.map(n=>n.id===e.id?{...n,done:t}:n)})},e.id)),(0,Y.jsxs)(H,{columns:`minmax(0, 1fr) auto`,gap:`xs`,align:`center`,children:[(0,Y.jsx)(p,{ref:c,"aria-label":`New checklist item`,placeholder:`Add an item`,autoComplete:`off`,value:Se,onValueChange:U,onKeyDown:e=>{e.key===`Enter`&&(e.preventDefault(),Le(G))}}),(0,Y.jsx)(f,{level:`tertiary`,startIcon:`icon-plus-line`,onClick:()=>Le(G),children:`Add item`})]})]}),(0,Y.jsxs)(M,{gap:`sm`,children:[(0,Y.jsx)(V,{level:3,children:`Details`}),(0,Y.jsx)(Je,{divider:!0,items:[{id:`reporter`,term:`Reporter`,description:sl[G.reporter].name},{id:`start`,term:`Start date`,description:G.start?Z(G.start):`Not set`},{id:`labels`,term:`Labels`,description:G.labels.length?(0,Y.jsx)(M,{direction:`row`,gap:`2xs`,wrap:!0,children:G.labels.map(e=>(0,Y.jsx)(Ve,{size:`sm`,theme:Ul[e],background:`subtle`,leadingIcon:!1,children:e},e))}):`None`},{id:`updated`,term:`Updated`,description:Qc(G.updated)}]})]})]})})})():void 0;return(0,Y.jsxs)(uu,{module:`workbench`,page:`tasks`,onNavigate:ke,sidePanel:nt,pageHeader:{title:`All tasks`,description:`Work across ${Kf.slice(0,-1).join(`, `)} and ${Kf[Kf.length-1]}.`,primary:{label:`New task`,onClick:()=>Be(),ref:u}},children:[(0,Y.jsxs)(M,{gap:`lg`,children:[qe,(0,Y.jsx)(ye,{role:`status`,children:W(Te.length,`task`)}),Te.length?v===`list`?Ze:et:Ye]}),(0,Y.jsxs)(Me,{open:P,onOpenChange:I,title:`New task`,onSubmit:ze.handleSubmit,primaryAction:{label:`Create task`},secondaryAction:{label:`Cancel`},children:[(0,Y.jsx)(p,{label:`Title`,placeholder:`Review the pricing page`,autoComplete:`off`,"data-autofocus":``,...ze.field(`title`)}),(0,Y.jsxs)(H,{columns:{mobile:1,desktop:2},gap:`md`,align:`start`,children:[(0,Y.jsx)(ee,{label:`Space`,options:Gf,...ze.selectField(`space`),onValueChange:e=>{ze.setValue(`space`,e,{touch:!0}),ze.setValue(`project`,Fl[e].projects[0])}}),(0,Y.jsx)(ee,{label:`Project`,options:He.projects.map(e=>({label:e,value:e})),...ze.selectField(`project`)}),(0,Y.jsx)(ee,{label:`Status`,options:Uf,...ze.selectField(`status`)}),(0,Y.jsx)(ee,{label:`Priority`,options:Wf,...ze.selectField(`priority`)})]}),(0,Y.jsx)(ep,{...ze.autocompleteField(`assignees`)}),(0,Y.jsx)(n,{label:`Due date`,...ze.dateField(`due`)}),(0,Y.jsx)(F,{label:`Description`,labelOptional:!0,placeholder:`What done looks like`,rows:3,...ze.field(`description`)})]}),(0,Y.jsx)(ie,{open:O!==null,onOpenChange:e=>{e||k(null)},title:O??`Filter`,primaryAction:{label:`Show ${W(Te.length,`task`)}`},children:O?(0,Y.jsx)(q,{"aria-label":O,children:We[O].options.map(e=>{let t=We[O].picked.includes(e.id);return(0,Y.jsx)(s,{title:e.label,caption:e.caption,leading:e.leading,selected:t,trailing:t?(0,Y.jsx)(Re,{name:`icon-check-line`,size:`base`,decorative:!0}):void 0,onClick:()=>We[O].setPicked(qf(We[O].picked,e.id))},e.id)})}):null})]})}var sp=`/**
 * Template: HR · Workbench › All tasks. Every task across the studio's spaces, in two views of the same work:
 * - List: one Table per status (each group collapses) with Task, Assignees, Due date, Priority and Status; Due date and
 *   Priority sort. A row opens the task; its ⋯ moves the task to another status or deletes it.
 * - Board: a column per status of clickable task cards. Drag a card to another column to move it.
 * - Search and the Assignee, Priority and Space filter chips narrow both views; a Space in the Sidebar picks its filter.
 * - A task opens in a Side Panel: status, priority, assignees, due date, description and checklist apply at once.
 * - Moves and deletes act at once and offer Undo in a Toast; New task opens a validated ModalForm.
 *
 * Copy it with ./HrShell, ./data and ./assets into your app and replace the sample data. Render it inside your app's
 * <ZenProvider>. Uses only @zen-ds/react components, no custom CSS.
 */
import { useEffect, useMemo, useRef, useState, type DragEvent, type KeyboardEvent } from "react";
import {
  AutocompleteField,
  Avatar,
  AvatarStack,
  Badge,
  BadgeCounter,
  BadgeStatus,
  BottomSheet,
  Box,
  Button,
  Card,
  Checkbox,
  Chip,
  DateField,
  DescriptionList,
  EmptyState,
  Grid,
  Heading,
  Icon,
  IconButton,
  InputField,
  List,
  ListItem,
  Menu,
  ModalForm,
  ProgressBar,
  ProgressCircle,
  Search,
  Segmented,
  SelectField,
  SidePanel,
  Stack,
  Table,
  TableActions,
  TableBadges,
  TableMedia,
  TableText,
  Text,
  TextAreaField,
  VisuallyHidden,
  plural,
  useFormState,
  useToast,
  useZen,
  type PopoverItemData,
  type TableColumn,
  type TableSort,
} from "@zen-ds/react";
import { HrShell, hrModules, type HrNavigate } from "./HrShell";
import {
  avatarOf,
  currentUser,
  daysFromToday,
  formatDate,
  formatRelative,
  now,
  people,
  personList,
  spaceList,
  spaces,
  taskPriorities,
  taskPriorityMeta,
  taskLabelTheme,
  taskStatuses,
  taskStatusProgress,
  taskStatusTheme,
  taskStep,
  tasks as seedTasks,
  toDate,
  toIsoDay,
  today,
  type Person,
  type PersonId,
  type SpaceId,
  type Task,
  type TaskPriority,
  type TaskStatus,
} from "./data";

/* ── Data: the workspace's tasks, each with its checklist ───────────────────────────────────────────────────────── */
type ChecklistItem = { id: string; label: string; done: boolean };
type WorkTask = Task & { checklist: ChecklistItem[] };
type View = "list" | "board";

const checklistOf = (id: string, items: Array<[label: string, done: boolean]>): ChecklistItem[] =>
  items.map(([label, done], index) => ({ id: \`\${id}-\${index + 1}\`, label, done }));
/** Sample checklists; the other tasks start without one. */
const seedChecklists: Record<string, ChecklistItem[]> = {
  "PD-142": checklistOf("PD-142", [["Map the current seven steps", true], ["Merge the account and profile steps", true], ["Move identity checks after sign-up", false], ["Prototype the four-step flow", false]]),
  "PD-138": checklistOf("PD-138", [["Data cells and headers", true], ["Hover and selected rows", true], ["Empty and loading rows", false]]),
  "PD-140": checklistOf("PD-140", [["Success state", true], ["Pending state", true], ["Failed state with retry", true]]),
  "PD-136": checklistOf("PD-136", [["Loading loop", true], ["Success tick", false], ["Error shake", false]]),
  "DEV-311": checklistOf("DEV-311", [["Reproduce in Safari 18", true], ["Keep focus inside the open calendar", false], ["Return focus to the field on close", false]]),
  "MKT-58": checklistOf("MKT-58", [["Outline the story", true], ["Collect launch numbers from Hana", true], ["First draft", false], ["Review with Alex", false]]),
};
const initialTasks: WorkTask[] = seedTasks.map((task) => ({ ...task, checklist: seedChecklists[task.id] ?? [] }));

/** Everyone who can be assigned, the signed-in person first. */
const assignable: Person[] = [currentUser, ...personList.filter((person) => person.id !== currentUser.id)];
const priorityRank: Record<TaskPriority, number> = { Low: 0, Medium: 1, High: 2, Urgent: 3 };
const sorters: Record<string, (a: WorkTask, b: WorkTask) => number> = {
  due: (a, b) => a.due.localeCompare(b.due),
  priority: (a, b) => priorityRank[a.priority] - priorityRank[b.priority],
};
const views = [
  { id: "list", label: "List", leading: "icon-list-line" },
  { id: "board", label: "Board", leading: "icon-kanban-chart-square-03-line" },
];
const statusOptions = taskStatuses.map((status) => ({ label: status, value: status }));
const priorityOptions = taskPriorities.map((priority) => ({ label: priority, value: priority }));
const spaceOptions = spaceList.map((space) => ({ label: space.name, value: space.id }));
const spaceNames = spaceList.map((space) => space.name);
const toggle = (list: string[], value: string) => (list.includes(value) ? list.filter((item) => item !== value) : [...list, value]);

/* ── Small pieces shared by the list, the board and the panel ──────────────────────────────────────────────────── */
/** The status mark: an empty ring for To do, a quarter, a half, and a tick when Done (the Badge themes are ring themes too).
 *  Decorative: the status heading beside it says the same word. */
const StatusMark = ({ status }: { status: TaskStatus }) => (
  <ProgressCircle value={taskStatusProgress[status]} theme={taskStatusTheme[status] as "neutral" | "blue" | "yellow" | "green"} decorative />
);
/** The step as a BadgeStatus: its ring fills as the task moves on; the label is the status word. */
const StatusBadge = ({ status }: { status: TaskStatus }) => <BadgeStatus status={taskStep[status]}>{status}</BadgeStatus>;
/** The priority flag in the priority's colour; \`named\` gives it a name when no label follows it. */
const PriorityFlag = ({ priority, size = "base", named = false }: { priority: TaskPriority; size?: "sm" | "base"; named?: boolean }) => (
  <Icon name={taskPriorityMeta[priority].icon} size={size} tone={taskPriorityMeta[priority].tone} title={named ? \`\${priority} priority\` : undefined} decorative={!named} />
);
/** People on a task: a stack of XSmall Avatars (Avatar/Stack Small), names in the alt text and the detail panel. */
const Assignees = ({ ids }: { ids: PersonId[] }) => (ids.length
  ? <AvatarStack size="xs" background="subtle" max={3} showMore items={ids.map((id) => avatarOf(people[id]))} />
  : null);
/** A person inside a Tag or a picker row: an XXSmall Avatar with one initial. */
const personMark = (person: Person) => <Avatar size="2xs" background="subtle" {...avatarOf(person)} alt="">{person.photo ? undefined : person.initials[0]}</Avatar>;
const assigneeOptions = assignable.map((person) => ({ id: person.id, label: person.name, leading: personMark(person) }));
/** The people picker of the panel and the New task form: a Tag per person, with their Avatar. */
const AssigneesField = ({ value, onValueChange, error }: { value: string[]; onValueChange: (ids: PersonId[]) => void; error?: string }) => (
  <AutocompleteField label="Assignees" options={assigneeOptions} value={value} onValueChange={(ids) => onValueChange(ids as PersonId[])} error={error}
    addLabel="Add person" popoverLabel="People" searchPlaceholder="Search people" />
);

/** How close the due date is: overdue and today are called out; Done tasks never are. */
function dueNote(task: WorkTask): { text: string; overdue: boolean } | null {
  if (task.status === "Done") return null;
  const days = daysFromToday(task.due);
  if (days < 0) return { text: \`\${plural(-days, "day")} overdue\`, overdue: true };
  if (days === 0) return { text: "Today", overdue: false };
  if (days === 1) return { text: "Tomorrow", overdue: false };
  return null;
}

/* ── DateField speaks MM/DD/YYYY, the data ISO days ─────────────────────────────────────────────────────────────── */
const pad = (value: number) => String(value).padStart(2, "0");
const toFieldDate = (day: string) => { const date = toDate(day); return \`\${pad(date.getMonth() + 1)}/\${pad(date.getDate())}/\${date.getFullYear()}\`; };
const fromFieldDate = (text: string) => {
  const match = /^(\\d{1,2})\\/(\\d{1,2})\\/(\\d{4})$/.exec(text.trim());
  if (!match) return null;
  const date = new Date(Number(match[3]), Number(match[1]) - 1, Number(match[2]));
  return date.getMonth() === Number(match[1]) - 1 ? toIsoDay(date) : null;
};

type TaskValues = { title: string; space: string; project: string; status: string; priority: string; assignees: string[]; due: string; description: string };
const blankTask: TaskValues = { title: "", space: "product-design", project: spaces["product-design"].projects[0], status: "To do", priority: "Medium", assignees: [currentUser.id], due: "", description: "" };

export function HrTasksTemplate() {
  const { toast, dismiss } = useToast();
  const phone = useZen()?.breakpoint === "mobile";
  // Clearing the search or the filters removes the button that did it, so focus goes back to Search.
  const searchRef = useRef<HTMLInputElement>(null);
  // Add item with nothing typed moves focus to the checklist field instead of doing nothing.
  const newItemRef = useRef<HTMLInputElement>(null);
  const newTaskRef = useRef<HTMLButtonElement>(null);
  // After a delete (or its Undo) focus moves to a task that is still there, never to <body>: the next row in the same
  // group (else the one before), the restored task, or New task when the group is gone ("" = New task).
  const [focusTask, setFocusTask] = useState<string | null>(null);
  useEffect(() => {
    if (focusTask === null) return;
    setFocusTask(null);
    const item = focusTask ? document.querySelector<HTMLElement>(\`[data-task="\${focusTask}"]\`) : null;
    const control = item?.matches("button, [tabindex]") ? item : item?.querySelector<HTMLElement>(".zen-list-item__wrapper, button");
    (control ?? (focusTask ? document.querySelector<HTMLElement>(\`[aria-label="Actions for \${focusTask}"]\`) : null) ?? newTaskRef.current)?.focus();
  }, [focusTask]);
  const [items, setItems] = useState(initialTasks);
  const [view, setView] = useState<View>("list");
  const [query, setQuery] = useState("");
  const [assigneeFilter, setAssigneeFilter] = useState<string[]>([]);
  const [priorityFilter, setPriorityFilter] = useState<string[]>([]);
  const [spaceFilter, setSpaceFilter] = useState<string[]>([]);
  // On a phone each filter chip opens its choices in a Bottom Sheet (the name of the open filter).
  const [sheet, setSheet] = useState<"Assignee" | "Priority" | "Space" | null>(null);
  const [sort, setSort] = useState<TableSort | null>({ columnId: "due", direction: "asc" });
  const [collapsed, setCollapsed] = useState<TaskStatus[]>([]);
  const [openId, setOpenId] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);
  // Board drag and drop: the card in flight and the column under it.
  const [dragging, setDragging] = useState<string | null>(null);
  const [dropTarget, setDropTarget] = useState<TaskStatus | null>(null);
  // Panel drafts: the due date while it is typed, and the next checklist item.
  const [dueDraft, setDueDraft] = useState<string | null>(null);
  const [dueLeft, setDueLeft] = useState(false);
  const [newItem, setNewItem] = useState("");

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = items.filter((task) =>
      (!q || [task.title, task.id, task.project, ...task.assignees.map((id) => people[id].name)].some((text) => text.toLowerCase().includes(q)))
      && (!assigneeFilter.length || task.assignees.some((id) => assigneeFilter.includes(id)))
      && (!priorityFilter.length || priorityFilter.includes(task.priority))
      && (!spaceFilter.length || spaceFilter.includes(task.space)));
    const sorter = sort ? sorters[sort.columnId] : undefined;
    if (!sort || !sorter) return list;
    const direction = sort.direction === "asc" ? 1 : -1;
    return [...list].sort((a, b) => sorter(a, b) * direction);
  }, [items, query, assigneeFilter, priorityFilter, spaceFilter, sort]);
  const byStatus = (status: TaskStatus) => shown.filter((task) => task.status === status);
  const opened = items.find((task) => task.id === openId) ?? null;
  const activeFilters = [query.trim(), assigneeFilter.length, priorityFilter.length, spaceFilter.length].filter(Boolean).length;
  const clearFilters = () => { setQuery(""); setAssigneeFilter([]); setPriorityFilter([]); setSpaceFilter([]); searchRef.current?.focus(); };
  const clearSearch = () => { setQuery(""); searchRef.current?.focus(); };

  const navigate: HrNavigate = ({ module, page }) => {
    if (module === "workbench" && page === "tasks") return;
    // A space in the Sidebar shows its tasks through the Space filter.
    if (module === "workbench" && page?.startsWith("space-")) {
      const id = page.slice("space-".length);
      if (id in spaces) setSpaceFilter([id]);
      else toast({ title: "No tasks in this space yet" });
      return;
    }
    if (module === "home") { toast({ title: "Home isn't part of this demo" }); return; }
    const { title, sections } = hrModules[module];
    const pages = sections.flatMap((section) => section.items.flatMap((item) => [item, ...(item.children ?? [])]));
    toast({ title: \`\${pages.find((item) => item.id === (page ?? pages[0]?.id))?.label ?? title} isn't part of this demo\` });
  };

  /* ── Task changes: every edit shows at once; moves and deletes offer Undo (the Toast closes once it's used) ── */
  // An edit stamps the task as updated now; Undo passes the old stamp back.
  const update = (id: string, patch: Partial<WorkTask>) =>
    setItems((list) => list.map((task) => (task.id === id ? { ...task, updated: now, ...patch } : task)));
  const move = (task: WorkTask, status: TaskStatus) => {
    if (task.status === status) return;
    update(task.id, { status });
    const toastId = toast({ title: "Task moved", children: \`\${task.id} · \${status}\`, action: { label: "Undo", onClick: () => { update(task.id, { status: task.status, updated: task.updated }); dismiss(toastId); } } });
  };
  const remove = (task: WorkTask) => {
    const index = items.findIndex((item) => item.id === task.id);
    const group = byStatus(task.status);
    const at = group.findIndex((item) => item.id === task.id);
    setItems((list) => list.filter((item) => item.id !== task.id));
    if (openId === task.id) setOpenId(null);
    setFocusTask((group[at + 1] ?? group[at - 1])?.id ?? "");
    const toastId = toast({ title: "Task deleted", children: \`\${task.id} · \${task.title}\`, action: { label: "Undo", onClick: () => { setItems((list) => [...list.slice(0, index), task, ...list.slice(index)]); setFocusTask(task.id); dismiss(toastId); } } });
  };
  const openTask = (id: string) => { setOpenId(id); setDueDraft(null); setDueLeft(false); setNewItem(""); };
  const addChecklistItem = (task: WorkTask) => {
    const label = newItem.trim();
    if (!label) { newItemRef.current?.focus(); return; }
    update(task.id, { checklist: [...task.checklist, { id: \`\${task.id}-\${Date.now()}\`, label, done: false }] });
    setNewItem("");
  };

  /* ── New task: a validated ModalForm; the key continues its space's numbering (PD-146 next) ── */
  const form = useFormState({
    initialValues: blankTask,
    validate: (values) => {
      const due = fromFieldDate(values.due);
      return {
        ...(values.title.trim() ? {} : { title: "Name the task, like Review the pricing page" }),
        ...(!values.due.trim() ? { due: "Pick a due date" } : !due ? { due: "Enter the date as MM/DD/YYYY" } : due < today ? { due: "Pick today or a later day" } : {}),
      };
    },
    onSubmit: (values) => {
      const space = spaces[values.space as SpaceId];
      const next = Math.max(0, ...items.filter((task) => task.space === space.id).map((task) => Number(task.id.split("-")[1]))) + 1;
      const task: WorkTask = {
        id: \`\${space.key}-\${next}\`, title: values.title.trim(), space: space.id, project: values.project, status: values.status as TaskStatus,
        priority: values.priority as TaskPriority, assignees: values.assignees as PersonId[], reporter: currentUser.id, due: fromFieldDate(values.due) ?? today,
        labels: [], description: values.description.trim(), updated: now, checklist: [],
      };
      setItems((list) => [task, ...list]);
      setCreating(false);
      const toastId = toast({ title: "Task created", children: \`\${task.id} · \${task.status}\`, action: { label: "View", onClick: () => { openTask(task.id); dismiss(toastId); } } });
    },
  });
  const startTask = (preset: Partial<TaskValues> = {}) => { form.reset({ ...blankTask, ...preset }); setOpenId(null); setCreating(true); };
  const formSpace = spaces[form.values.space as SpaceId];

  /* ── Toolbar: Search, three filter chips (Clear all once two are on) and the view switch ── */
  const filters: Record<"Assignee" | "Priority" | "Space", { options: PopoverItemData[]; picked: string[]; setPicked: (next: string[]) => void }> = {
    Assignee: { options: assignable.map((person) => ({ id: person.id, label: person.name, caption: person.id === currentUser.id ? "You" : person.role, leading: <Avatar size="sm" background="subtle" {...avatarOf(person)} alt="" />, theme: "avatar-small" })), picked: assigneeFilter, setPicked: setAssigneeFilter },
    Priority: { options: taskPriorities.map((priority) => ({ id: priority, label: priority, leading: <PriorityFlag priority={priority} /> })), picked: priorityFilter, setPicked: setPriorityFilter },
    Space: { options: spaceList.map((space) => ({ id: space.id, label: space.name, caption: space.key })), picked: spaceFilter, setPicked: setSpaceFilter },
  };
  // Desktop: the chip's Popover. Phone: the chip opens a Bottom Sheet with the same choices (popovers are for pointers).
  const filterChip = (id: keyof typeof filters) => {
    const { options, picked, setPicked } = filters[id];
    const label = picked.length === 1 ? String(options.find((option) => option.id === picked[0])?.label ?? id) : id;
    const shared = { variant: "advanced", size: "md", dropdown: true, selectionMode: "multiple", selected: picked.length > 0, selectionCount: picked.length, onClearSelection: () => setPicked([]) } as const;
    return phone
      ? <Chip key={id} {...shared} aria-haspopup="dialog" aria-expanded={sheet === id} onClick={() => setSheet(id)}>{label}</Chip>
      : (
        <Chip key={id} {...shared} popoverMultiple popoverLabel={id} popoverItems={options.map((option) => ({ ...option, selected: picked.includes(option.id) }))}
          onPopoverSelect={(item) => setPicked(toggle(picked, item.id))}>{label}</Chip>
      );
  };
  const toolbar = (
    <Grid columns={{ mobile: 1, desktop: "minmax(0, 240px) minmax(0, 1fr) auto" }} gap="sm" align="start">
      <Search ref={searchRef} aria-label="Search tasks" placeholder="Search tasks" value={query} onValueChange={setQuery} />
      {/* On a phone the chips stay on one row that scrolls sideways. */}
      <Stack direction="row" gap="xs" align="center" wrap={!phone} paddingY={phone ? "2xs" : undefined} style={phone ? { overflowX: "auto" } : undefined}>
        {filterChip("Assignee")}
        {filterChip("Priority")}
        {filterChip("Space")}
        {activeFilters >= 2 ? <Button level="tertiary" onClick={clearFilters}>Clear all</Button> : null}
      </Stack>
      <Segmented aria-label="Task view" options={views} value={view} onValueChange={(id) => setView(id as View)} fullWidth={phone} />
    </Grid>
  );
  const noMatch = query.trim() && !assigneeFilter.length && !priorityFilter.length && !spaceFilter.length
    ? <EmptyState title={\`No results for “\${query.trim()}”\`} headingLevel={2} icon="icon-search-medium-line" secondaryAction={{ label: "Clear search", onClick: clearSearch }}>Search by title, key, project or assignee.</EmptyState>
    : <EmptyState title="No tasks match" headingLevel={2} icon="icon-search-medium-line" secondaryAction={{ label: "Clear filters", onClick: clearFilters }}>Try another assignee, priority or space.</EmptyState>;

  /* ── List: one table per status, each under a collapsible h2 ── */
  const columns: TableColumn<WorkTask>[] = [
    { id: "task", header: "Task", cell: (task) => <TableText bold caption={\`\${task.id} · \${task.project}\`}>{task.title}</TableText> },
    { id: "assignees", header: "Assignees", width: "112px", cell: (task) => <Assignees ids={task.assignees} /> },
    { id: "due", header: "Due date", width: "144px", sortable: true, cell: (task) => {
      const note = dueNote(task);
      return <TableText caption={note?.text}>{note?.overdue ? <Text as="span" tone="negative">{formatDate(task.due)}</Text> : formatDate(task.due)}</TableText>;
    } },
    { id: "priority", header: "Priority", width: "128px", sortable: true, cell: (task) => <TableMedia bold={false} media={<PriorityFlag priority={task.priority} />}>{task.priority}</TableMedia> },
    { id: "status", header: "Status", width: "152px", cell: (task) => <TableBadges><StatusBadge status={task.status} /></TableBadges> },
    { id: "actions", header: <VisuallyHidden>Actions</VisuallyHidden>, width: "56px", align: "right", cell: (task) => (
      <TableActions>
        <Menu align="end" trigger={<IconButton appearance="flat" level="primary" size="md" icon="icon-dots-horizontal-line" aria-label={\`Actions for \${task.id}\`} />}
          items={[
            { type: "group", label: "Move to", items: taskStatuses.filter((status) => status !== task.status).map((status) => ({ id: \`move-\${status}\`, label: status, onSelect: () => move(task, status) })) },
            { type: "separator" },
            { id: "delete", label: "Delete task", danger: true, onSelect: () => remove(task) },
          ]} />
      </TableActions>
    ) },
  ];
  const listView = (
    <Stack gap="xl">
      {taskStatuses.map((status) => {
        const rows = byStatus(status);
        if (!rows.length) return null;
        const open = !collapsed.includes(status);
        const headingId = \`hr-tasks-group-\${status.replace(/\\s+/g, "-").toLowerCase()}\`;
        return (
          // The rows pad 12px above and below themselves, so the header sits xs above them on every device.
          <Stack key={status} gap="xs">
            <Stack direction="row" gap="xs" align="center">
              <IconButton appearance="flat" level="primary" size={phone ? "md" : "sm"} icon={open ? "icon-chevron-down-01-line" : "icon-chevron-right-01-line"}
                aria-label={\`\${open ? "Collapse" : "Expand"} \${status}\`} aria-expanded={open}
                onClick={() => setCollapsed((list) => (open ? [...list, status] : list.filter((item) => item !== status)))} />
              <StatusMark status={status} />
              <Heading level={2} textStyle="Heading/4" id={headingId}>{status}</Heading>
              <BadgeCounter theme="neutral" background="subtle" value={rows.length} />
            </Stack>
            {!open ? null : phone ? (
              // A phone lists the same rows: key, due date and priority in the caption, the people at the end.
              <List aria-labelledby={headingId}>
                {rows.map((task) => {
                  const note = dueNote(task);
                  return <ListItem key={task.id} data-task={task.id} title={task.title} caption={\`\${task.id} · \${note?.text ?? formatDate(task.due, { year: false })} · \${task.priority} priority\`}
                    trailing={<Assignees ids={task.assignees} />} selected={task.id === openId} onClick={() => openTask(task.id)} />;
                })}
              </List>
            ) : (
              // The open task's row stays selected while its panel is open.
              <Table aria-labelledby={headingId} rows={rows} getRowId={(task) => task.id} columns={columns} sort={sort} onSortChange={setSort}
                currentRowId={openId} onRowClick={(task) => openTask(task.id)} />
            )}
          </Stack>
        );
      })}
    </Stack>
  );

  /* ── Board: a column per status; cards open the task and drag to another column ── */
  const dropOn = (status: TaskStatus) => ({
    onDragOver: (event: DragEvent<HTMLElement>) => { if (!dragging) return; event.preventDefault(); event.dataTransfer.dropEffect = "move"; setDropTarget(status); },
    onDragLeave: (event: DragEvent<HTMLElement>) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setDropTarget(null); },
    onDrop: (event: DragEvent<HTMLElement>) => {
      event.preventDefault();
      const task = items.find((item) => item.id === dragging);
      if (task) move(task, status);
      setDragging(null); setDropTarget(null);
    },
  });
  const boardCard = (task: WorkTask) => {
    const note = dueNote(task);
    return (
      <Card key={task.id} data-task={task.id} as="article" spacing="sm" selected={task.id === openId} onClick={() => openTask(task.id)} draggable
        onDragStart={(event: DragEvent<HTMLElement>) => { event.dataTransfer.setData("text/plain", task.id); event.dataTransfer.effectAllowed = "move"; setDragging(task.id); }}
        onDragEnd={() => { setDragging(null); setDropTarget(null); }}>
        <Stack gap="sm">
          <Heading level={3} textStyle="Heading/Subheading" truncate={2}>{task.title}</Heading>
          {task.labels.length ? (
            <Stack direction="row" gap="2xs" wrap>
              {task.labels.slice(0, 2).map((label) => <Badge key={label} size="sm" theme={taskLabelTheme[label]} background="subtle" leadingIcon={false}>{label}</Badge>)}
            </Stack>
          ) : null}
          {/* The due date leads the footer (red once overdue); the priority flag and the people close it. */}
          <Stack direction="row" gap="xs" align="center" justify="between" wrap>
            <Stack direction="row" gap="2xs" align="center">
              <Text as="span" tone={note?.overdue ? "negative" : "light"}><Icon name="icon-calendar-line" size="sm" decorative /></Text>
              <Text as="span" textStyle="Body/Small/Regular" tone={note?.overdue ? "negative" : "base"}>{note && !note.overdue ? note.text : formatDate(task.due, { year: false })}</Text>
              {note?.overdue ? <VisuallyHidden>, overdue</VisuallyHidden> : null}
            </Stack>
            <Stack direction="row" gap="xs" align="center">
              <PriorityFlag priority={task.priority} size="sm" named />
              <Assignees ids={task.assignees} />
            </Stack>
          </Stack>
        </Stack>
      </Card>
    );
  };
  // Four columns of at least 200px; a narrower frame (a docked panel) scrolls the board sideways, a phone stacks them.
  const boardView = (
    <Box style={phone ? undefined : { overflowX: "auto" }}>
      <Grid columns={{ mobile: 1, tablet: "repeat(4, minmax(200px, 1fr))", desktop: "repeat(4, minmax(200px, 1fr))" }} gap="sm" align="start">
        {taskStatuses.map((status) => {
          const cards = byStatus(status);
          const headingId = \`hr-tasks-column-\${status.replace(/\\s+/g, "-").toLowerCase()}\`;
          return (
            <Box key={status} as="section" aria-labelledby={headingId} surface={dropTarget === status ? "subtle" : "pale"} radius="xl" padding="xs" {...dropOn(status)}>
              <Stack gap="xs">
                <Stack direction="row" gap="xs" align="center" paddingX="xs" paddingY="2xs">
                  <StatusMark status={status} />
                  <Heading level={2} textStyle="Heading/4" id={headingId}>{status}</Heading>
                  {cards.length ? <BadgeCounter theme="neutral" background="subtle" value={cards.length} /> : null}
                </Stack>
                {cards.map(boardCard)}
                <Button appearance="flat" level="primary" startIcon="icon-plus-line" onClick={() => startTask({ status })}>Add task</Button>
              </Stack>
            </Box>
          );
        })}
      </Grid>
    </Box>
  );

  /* ── Task panel: fields apply at once; Mark as done is the main step ── */
  const dueError = dueLeft && dueDraft !== null && !fromFieldDate(dueDraft) ? "Enter the date as MM/DD/YYYY" : undefined;
  const panel = opened ? (() => {
    const space = spaces[opened.space];
    const done = opened.checklist.filter((item) => item.done).length;
    // One button that changes its step, so keyboard focus stays on it after Mark as done or Reopen task.
    const action = opened.status === "Done"
      ? { label: "Reopen task", level: "tertiary" as const, onClick: () => move(opened, "To do") }
      : { label: "Mark as done", onClick: () => move(opened, "Done") };
    return (
      <SidePanel type="standard" title={opened.title} description={\`\${opened.id} · \${space.name} · \${opened.project}\`} open onOpenChange={(open) => { if (!open) setOpenId(null); }} primaryAction={action}
        // Delete is in the panel too, so a phone (whose rows have no ⋯ menu) can reach it; Undo is in the Toast.
        secondaryAction={{ label: "Delete task", level: "danger-secondary", onClick: () => remove(opened) }}>
        <Stack gap="xl">
          <Stack gap="md">
            <Grid columns={2} gap="md" align="start">
              <SelectField label="Status" options={statusOptions} value={opened.status} onValueChange={(value) => move(opened, value as TaskStatus)} />
              <SelectField label="Priority" options={priorityOptions} value={opened.priority} onValueChange={(value) => update(opened.id, { priority: value as TaskPriority })} />
            </Grid>
            <AssigneesField value={opened.assignees} onValueChange={(ids) => update(opened.id, { assignees: ids })} />
            <DateField label="Due date" value={dueDraft ?? toFieldDate(opened.due)} error={dueError} onBlur={() => setDueLeft(true)}
              onValueChange={(text) => { setDueDraft(text); const day = fromFieldDate(text); if (day) update(opened.id, { due: day }); }} />
            <TextAreaField label="Description" placeholder="What done looks like" rows={3} value={opened.description} onValueChange={(description) => update(opened.id, { description })} />
          </Stack>

          <Stack gap="sm">
            <Stack direction="row" gap="sm" align="center" justify="between">
              <Heading level={3}>Checklist</Heading>
              {opened.checklist.length ? <Text as="span" textStyle="Body/Small/Regular" tone="base">{done} of {opened.checklist.length} done</Text> : null}
            </Stack>
            {opened.checklist.length ? <ProgressBar value={Math.round((done / opened.checklist.length) * 100)} theme={done === opened.checklist.length ? "status" : "neutral"} aria-label="Checklist progress" /> : null}
            {opened.checklist.map((item) => (
              <Checkbox key={item.id} label={item.label} checked={item.done}
                onCheckedChange={(checked) => update(opened.id, { checklist: opened.checklist.map((entry) => (entry.id === item.id ? { ...entry, done: checked } : entry)) })} />
            ))}
            <Grid columns="minmax(0, 1fr) auto" gap="xs" align="center">
              <InputField ref={newItemRef} aria-label="New checklist item" placeholder="Add an item" autoComplete="off" value={newItem} onValueChange={setNewItem}
                onKeyDown={(event: KeyboardEvent<HTMLInputElement>) => { if (event.key === "Enter") { event.preventDefault(); addChecklistItem(opened); } }} />
              <Button level="tertiary" startIcon="icon-plus-line" onClick={() => addChecklistItem(opened)}>Add item</Button>
            </Grid>
          </Stack>

          <Stack gap="sm">
            <Heading level={3}>Details</Heading>
            <DescriptionList divider items={[
              { id: "reporter", term: "Reporter", description: people[opened.reporter].name },
              { id: "start", term: "Start date", description: opened.start ? formatDate(opened.start) : "Not set" },
              { id: "labels", term: "Labels", description: opened.labels.length
                ? <Stack direction="row" gap="2xs" wrap>{opened.labels.map((label) => <Badge key={label} size="sm" theme={taskLabelTheme[label]} background="subtle" leadingIcon={false}>{label}</Badge>)}</Stack>
                : "None" },
              { id: "updated", term: "Updated", description: formatRelative(opened.updated) },
            ]} />
          </Stack>
        </Stack>
      </SidePanel>
    );
  })() : undefined;

  return (
    <HrShell module="workbench" page="tasks" onNavigate={navigate} sidePanel={panel}
      pageHeader={{ title: "All tasks", description: \`Work across \${spaceNames.slice(0, -1).join(", ")} and \${spaceNames[spaceNames.length - 1]}.\`,
        primary: { label: "New task", onClick: () => startTask(), ref: newTaskRef } }}>
      <Stack gap="lg">
        {toolbar}
        <VisuallyHidden role="status">{plural(shown.length, "task")}</VisuallyHidden>
        {shown.length ? (view === "list" ? listView : boardView) : noMatch}
      </Stack>

      <ModalForm open={creating} onOpenChange={setCreating} title="New task" onSubmit={form.handleSubmit}
        primaryAction={{ label: "Create task" }} secondaryAction={{ label: "Cancel" }}>
        <InputField label="Title" placeholder="Review the pricing page" autoComplete="off" data-autofocus="" {...form.field("title")} />
        <Grid columns={{ mobile: 1, desktop: 2 }} gap="md" align="start">
          <SelectField label="Space" options={spaceOptions} {...form.selectField("space")}
            onValueChange={(value) => { form.setValue("space", value, { touch: true }); form.setValue("project", spaces[value as SpaceId].projects[0]); }} />
          <SelectField label="Project" options={formSpace.projects.map((project) => ({ label: project, value: project }))} {...form.selectField("project")} />
          <SelectField label="Status" options={statusOptions} {...form.selectField("status")} />
          <SelectField label="Priority" options={priorityOptions} {...form.selectField("priority")} />
        </Grid>
        <AssigneesField {...form.autocompleteField("assignees")} />
        <DateField label="Due date" {...form.dateField("due")} />
        <TextAreaField label="Description" labelOptional placeholder="What done looks like" rows={3} {...form.field("description")} />
      </ModalForm>
      {/* Phone filters: picks keep the sheet open; Show closes it on the filtered list. */}
      <BottomSheet open={sheet !== null} onOpenChange={(open) => { if (!open) setSheet(null); }} title={sheet ?? "Filter"}
        primaryAction={{ label: \`Show \${plural(shown.length, "task")}\` }}>
        {sheet ? (
          <List aria-label={sheet}>
            {filters[sheet].options.map((option) => {
              const selected = filters[sheet].picked.includes(option.id);
              return <ListItem key={option.id} title={option.label} caption={option.caption} leading={option.leading} selected={selected}
                trailing={selected ? <Icon name="icon-check-line" size="base" decorative /> : undefined} onClick={() => filters[sheet].setPicked(toggle(filters[sheet].picked, option.id))} />;
            })}
          </List>
        ) : null}
      </BottomSheet>
    </HrShell>
  );
}
`,cp=e({examples:()=>pp,pages:()=>fp,templates:()=>lp}),lp=ji(void 0,`templates`,[{id:`admin-list`,title:`Admin list · Team members`,description:`A workspace admin's members page: search, role and status filters, a sortable table with row menus and bulk actions in an Action Bar, and a validated invite form.`,Component:ps,source:ms,file:`src/templates/AdminListTemplate.tsx`},{id:`detail`,title:`Detail page · Invoice`,description:`An invoice with its status, Record payment and a More menu, line items with totals, the amount due with an overdue reminder, the client, and an activity timeline.`,Component:vc,source:yc,file:`src/templates/DetailTemplate.tsx`},{id:`dashboard`,title:`Dashboard`,description:`A studio's operations overview in staggered columns: revenue or profit over its months, what is due next, the project over budget, recent activity, a featured project and utilization, with breakdown panels, a period filter, an active projects table that opens a project panel, and a new project form.`,Component:Na,source:Pa,file:`src/templates/DashboardTemplate.tsx`},{id:`settings-form`,title:`Settings form`,description:`A workspace owner's settings in annotated sections: a validated profile with photo upload and a Save bar that says why it's off, instant email toggles, password and 2-step verification, and a delete-workspace dialog that asks for the name.`,Component:Rs,source:Js,file:`src/templates/SettingsFormTemplate.tsx`},{id:`sign-in`,title:`Sign in`,description:`A centred sign-in card: validated email and password with Show password, a loading state, a wrong-credentials message, SSO, a forgot-password flow and legal links.`,Component:Ks,source:qs,file:`src/templates/SignInTemplate.tsx`},{id:`mobile-list`,title:`Mobile list · Orders`,description:`A phone order list: a large title whose Search folds on scroll, status chips and a date Bottom Sheet, thumbnail rows with a status and relative time, Load more, and an order sheet with cancel (Undo) and order again.`,Component:Io,source:Ys,file:`src/templates/MobileListTemplate.tsx`,mobile:!0},{id:`mobile-detail`,title:`Mobile detail · Order`,description:`A phone order detail: Back and Share, the arrival day, the delivery Stepper, the prints with thumbnails, delivery details with Copy, totals, and an Action Bar whose Get help opens an action Bottom Sheet.`,Component:zc,source:Bc,file:`src/templates/MobileDetailTemplate.tsx`,mobile:!0},{id:`empty-error`,title:`Empty and error states`,description:`A Projects page in its real states: a failed load with Try again, loading skeletons, filters with no match, a new workspace with no projects yet, and a deleted project's not-found page.`,Component:fo,source:po,file:`src/templates/EmptyErrorTemplate.tsx`},{id:`hr-home`,title:`HR · Home`,description:`The HR workspace's landing page on the icon rail: Zen AI with quick actions, approvals to review with Undo, who's out, the next public holiday and the studio's key numbers.`,Component:Nu,source:Pu,file:`src/templates/hr/HrHomeTemplate.tsx`},{id:`hr-expense-overview`,title:`HR · Expense overview`,description:`Spend for finance leads and approvers: a period filter, the spend over its months, the claims that wait, the budget left, the split by category, team budgets, payouts, and recent claims that open for approval.`,Component:dd,source:fd,file:`src/templates/hr/HrExpenseOverviewTemplate.tsx`},{id:`hr-my-expenses`,title:`HR · My expenses`,description:`Your own claims: what isn't paid yet, the rejected claim to fix, a filtered and sortable claims table (a list with Bottom Sheets on a phone), a claim panel with its receipt and timeline, and a new expense form.`,Component:Nd,source:Pd,file:`src/templates/hr/HrMyExpensesTemplate.tsx`},{id:`hr-my-leaves`,title:`HR · My leaves`,description:`Your time off: a countdown to the next leave, the days left of each type, every request with filters, a request panel with cancel and Undo, and a request form that counts working days.`,Component:Qd,source:$d,file:`src/templates/hr/HrMyLeavesTemplate.tsx`},{id:`hr-leave-types`,title:`HR · Leave types`,description:`The leave policies an HR admin manages: pay, allowance, carry-over and who it applies to, an Active toggle with Undo, and add, edit, duplicate and delete flows.`,Component:pf,source:mf,file:`src/templates/hr/HrLeaveTypesTemplate.tsx`},{id:`hr-public-holiday`,title:`HR · Public holidays`,description:`Holidays per office country with flags and a year switch: the next holiday, days off and people covered, and a holiday table with edit, keep open and remove with Undo.`,Component:Pf,source:Ff,file:`src/templates/hr/HrPublicHolidayTemplate.tsx`},{id:`hr-tasks`,title:`HR · All tasks`,description:`Tasks across the studio's spaces as a grouped list or a board: search and filters, a task panel, moving status (drag on the board) with Undo, and a new task form.`,Component:op,source:sp,file:`src/templates/hr/HrTasksTemplate.tsx`}]);function up(){return(0,Y.jsx)(Pi,{title:`Templates`,previewClassName:`patpl-preview`,controls:(0,Y.jsxs)(j,{textStyle:`Body/Small/Regular`,tone:`base`,children:[W(lp.length,`template`),` · open “Code” on a template for its file`]}),code:`// Copy a file from src/templates (shipped in the package) into your app.\n${lp.map(e=>`// ${e.file} — ${e.description}`).join(`
`)}`,children:(0,Y.jsx)(q,{"aria-label":`Templates`,children:lp.map(e=>(0,Y.jsx)(s,{title:e.title,caption:(0,Y.jsxs)(Y.Fragment,{children:[e.description,` `,(0,Y.jsx)(j,{as:`span`,textStyle:`Body/Code/Regular`,tone:`light`,children:e.file.replace(`src/templates/`,``)})]})},e.id))})})}function dp({template:e}){let{Component:t}=e;return e.mobile?(0,Y.jsx)(di,{className:`patpl-phone`,label:e.title,children:(0,Y.jsx)(He,{paint:!1,breakpoint:`mobile`,children:(0,Y.jsx)(m,{children:(0,Y.jsx)(t,{})})})}):(0,Y.jsx)(`div`,{className:`patpl-frame`,children:(0,Y.jsx)(`div`,{className:`patpl-frame__scroll`,children:(0,Y.jsx)(He,{paint:!0,portal:!1,syncDocument:!1,breakpoint:`auto`,className:`patpl-app`,children:(0,Y.jsx)(t,{})})})})}var fp=ji(void 0,`pages`,{templates:{label:`Templates`,eyebrow:`Templates`,title:`Page templates`,description:`Complete screens built only from Zen components: copy one into your app, then replace the sample data. Each is type-checked and passes the usage harness.`,playground:up}}),pp=ji(void 0,`examples`,{templates:lp.map(e=>({title:e.title,description:`${e.description} File: ${e.file}.`,wide:!e.mobile,screen:!e.mobile,render:()=>(0,Y.jsx)(dp,{template:e}),code:e.source}))});export{An as A,Qr as C,Hn as D,Mn as E,ot as F,st as I,ct as L,lt as M,mt as N,Ln as O,ut as P,it as R,ri as S,Gn as T,ui as _,Pi as a,ni as b,Ni as c,hi as d,Si as f,fi as g,di as h,cp as i,St as j,Dn as k,xi as l,mi as m,fp as n,Fi as o,pi as p,lp as r,ji as s,pp as t,bi as u,ei as v,Zr as w,ii as x,ti as y};