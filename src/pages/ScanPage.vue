<template>
  <div class="workbench-theme min-h-screen bg-neutral-50 font-sans selection:bg-primary-100 selection:text-primary-900" :class="{ 'workbench-home': isPanelActive('home') }">
    <AppHeader mode="dashboard" :dashboard-context="headerVariant" />
    <div class="relative flex flex-col lg:flex-row">
      <aside class="workbench-navigation hidden w-20 flex-shrink-0 flex-col self-start border-r border-neutral-100 bg-white px-4 pb-4 pt-8 lg:flex xl:w-72 transition-all duration-300 ease-in-out">
        <div class="workbench-navigation-main -mx-2 min-h-0 flex-1 overflow-y-auto overscroll-contain px-2 pb-2">
          <nav class="space-y-1">
            <div class="workbench-panel-navigation relative grid gap-2">
              <span
                v-if="isWorkbenchPanel"
                aria-hidden="true"
                class="workbench-nav-selection liquid-glass liquid-glass-selected"
                :class="{ 'is-document': isPanelActive('document') }"
              />
              <button
                type="button"
                :aria-current="isPanelActive('home') ? 'page' : undefined"
                :class="{ 'liquid-glass-selected': isPanelActive('home') }"
                class="nav-item liquid-glass group relative flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200"
                @click="setActivePanel('home')"
              >
                <HomeIcon :class="['h-5 w-5 transition-colors', isPanelActive('home') ? 'text-primary-700' : 'text-neutral-400 group-hover:text-neutral-600']" />
                <span class="nav-label">{{ t('scan.nav.home') }}</span>
              </button>
              <button
                type="button"
                :aria-current="isPanelActive('document') ? 'page' : undefined"
                :class="{ 'liquid-glass-selected': isPanelActive('document') }"
                class="nav-item liquid-glass group relative flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200"
                @click="setActivePanel('document')"
              >
                <DocumentTextIcon :class="['h-5 w-5 transition-colors', isPanelActive('document') ? 'text-primary-700' : 'text-neutral-400 group-hover:text-neutral-600']" />
                <span class="nav-label">{{ t('scan.nav.document') }}</span>
              </button>
            </div>
            <div class="relative pt-4">
              <button
                ref="newMenuButtonRef"
                type="button"
                class="nav-item liquid-glass liquid-glass-selected workbench-new group relative flex w-full items-center gap-3 rounded-lg bg-gradient-to-r from-primary-700 via-primary-600 to-primary-500 px-4 py-2.5 text-sm font-medium text-white shadow-sm shadow-primary-900/10 ring-1 ring-primary-400/30 transition-all hover:-translate-y-0.5 hover:from-primary-800 hover:via-primary-700 hover:to-primary-600 hover:shadow-md hover:shadow-primary-900/15"
                @click="toggleNewMenu"
              >
                <PlusIcon class="h-4 w-4 text-white" />
                <span class="nav-label text-white">{{ t('scan.nav.new') }}</span>
              </button>
              <transition
                name="fade"
                enter-active-class="transition ease-out duration-200"
                enter-from-class="opacity-0 translate-y-1"
                enter-to-class="opacity-100 translate-y-0"
                leave-active-class="transition ease-in duration-150"
                leave-from-class="opacity-100 translate-y-0"
                leave-to-class="opacity-0 translate-y-1"
              >
                <div
                  v-if="newMenuOpen"
                  ref="newMenuRef"
                  class="absolute left-0 right-0 top-full z-20 mt-2 w-full origin-top rounded-xl border border-neutral-100 bg-white p-1.5 shadow-premium text-sm"
                >
                  <button type="button" class="w-full rounded-lg px-3 py-2 text-left text-neutral-700 hover:bg-neutral-50 hover:text-primary-600 transition-colors" @click="startNewScan">{{ t('scan.nav.newScan') }}</button>
                  <button
                    type="button"
                    class="w-full rounded-lg px-3 py-2 text-left text-neutral-400 cursor-not-allowed"
                    @click="triggerMultiUpload"
                  >
                    {{ t('scan.nav.multiUpload') }}
                  </button>
                </div>
              </transition>
            </div>
          </nav>
          <div class="m-2 mt-8 rounded-2xl border border-dashed border-neutral-200 bg-neutral-50/50 p-4 text-xs leading-relaxed text-neutral-500">
            <p>{{ t('scan.sidebarTip') }}</p>
          </div>
        </div>
        <div class="workbench-navigation-footer mt-4 shrink-0 space-y-1 border-t border-neutral-100 pt-4">
          <button
            type="button"
            :aria-current="isPanelActive('profile') ? 'page' : undefined"
            :class="{ 'liquid-glass-selected': isPanelActive('profile') }"
            class="nav-item liquid-glass group relative flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200"
            @click="goToProfile"
          >
            <Cog6ToothIcon :class="['h-5 w-5 transition-colors', isPanelActive('profile') ? 'text-primary-700' : 'text-neutral-400 group-hover:text-neutral-600']" />
            <span class="nav-label">{{ t('scan.nav.settings') }}</span>
          </button>
            <button
              type="button"
              :aria-current="isPanelActive('qa') ? 'page' : undefined"
              :class="{ 'liquid-glass-selected': isPanelActive('qa') }"
              class="nav-item liquid-glass group relative flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200"
              @click="setActivePanel('qa')"
            >
              <QuestionMarkCircleIcon :class="['h-5 w-5 transition-colors', isPanelActive('qa') ? 'text-primary-700' : 'text-neutral-400 group-hover:text-neutral-600']" />
              <span class="nav-label">{{ t('scan.nav.qa') }}</span>
            </button>
        </div>
      </aside>

      <main class="relative z-0 flex min-w-0 min-h-[calc(100vh-4rem)] flex-1 flex-col">
        <div v-if="isPanelActive('home')" class="dashboard-home relative flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <div
            :class="[
              'mx-auto flex w-full max-w-7xl flex-col gap-6',
              isFeatureModalOpen ? 'pointer-events-none select-none filter blur-sm transition-all duration-300' : 'transition-all duration-300',
            ]"
          >
            <header class="flex flex-col gap-4">
              <div class="space-y-2">
                <div class="flex flex-wrap items-center gap-3">
                  <h1 class="max-w-full break-words text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900">
                    {{ t('scan.welcome.title', { name: userDisplayName }) }}
                  </h1>
                  <span class="inline-flex items-center rounded-full bg-primary-50 px-3 py-1 text-xs font-semibold text-primary-700 ring-1 ring-inset ring-primary-700/10">
                    {{ userPlanTag }}
                  </span>
                </div>
                <p class="max-w-2xl text-sm leading-6 text-slate-500">{{ activeQuote }}</p>
              </div>
              <OnboardingStepsBar
                v-if="showOnboarding"
                :steps="onboardingSteps"
                @skip="dismissOnboarding"
                @complete="completeOnboarding"
                class="mt-4"
              />
            </header>

            <section class="grid items-start gap-5 xl:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)]">
              <div class="home-overview rounded-2xl p-5 sm:p-7">
                <div>
                  <div class="flex flex-col gap-4">
                    <div class="max-w-2xl">
                      <h2 class="text-2xl font-semibold leading-snug tracking-tight text-slate-900">{{ dashboardHomeCopy.commandCenterTitle }}</h2>
                    </div>
                  </div>

                  <button
                    type="button"
                    class="home-primary liquid-glass liquid-glass-selected mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold"
                    @click="startNewScan"
                  >
                    <PlusIcon class="h-4 w-4" aria-hidden="true" />
                    {{ dashboardHomeCopy.primaryCta }}
                    <ArrowRightIcon class="h-4 w-4" aria-hidden="true" />
                  </button>

                  <div class="mt-6 grid grid-cols-3 gap-3 border-t border-primary-200/70 pt-5 sm:gap-5">
                    <div
                      v-for="item in homeStatCards"
                      :key="item.label"
                      class="min-w-0"
                    >
                      <p class="min-h-10 text-xs leading-5 text-slate-600 sm:min-h-0">{{ item.label }}</p>
                      <p class="mt-2 text-2xl font-semibold tabular-nums tracking-tight text-primary-900 sm:text-3xl">{{ item.value }}</p>
                      <p v-if="item.description" class="mt-1 text-[11px] leading-5 text-slate-600">{{ item.description }}</p>
                    </div>
                  </div>
                  <button
                    v-if="!isQuotaReady && !isQuotaLoading"
                    type="button"
                    class="home-quota-retry mt-3 text-xs font-semibold text-primary-700 underline underline-offset-4"
                    @click="refreshQuota()"
                  >{{ t('scan.history.retry') }}</button>
                </div>
              </div>

              <div class="home-surface min-w-0 rounded-2xl p-5 sm:p-6">
                <div class="flex items-center justify-between gap-4">
                  <div>
                    <h3 class="text-lg font-semibold tracking-tight text-neutral-900">{{ dashboardHomeCopy.snapshotTitle }}</h3>
                  </div>
                  <span class="shrink-0 text-xs text-slate-500">
                    {{ dashboardHomeCopy.snapshotBadge }}
                  </span>
                </div>
                <div v-if="scanStore.historyLoadFailed" role="alert" class="mt-5 rounded-xl bg-amber-50 p-3 text-sm text-amber-900">
                  {{ t('scan.history.loadFailed') }}
                  <button type="button" class="ml-2 font-semibold underline" :disabled="scanStore.isHistoryLoading" @click="retryHistoryLoad">
                    {{ t('scan.history.retry') }}
                  </button>
                </div>
                <div v-if="homeActivityItems.length" class="mt-4 divide-y divide-slate-100">
                  <button
                    v-for="item in homeActivityItems"
                    :key="item.recordId"
                    type="button"
                    class="group w-full rounded-lg px-2 py-4 text-left transition-colors hover:bg-primary-50/70"
                    @click="openHistoryRecord(item.recordId)"
                  >
                    <div class="flex items-start justify-between gap-3">
                      <div class="min-w-0">
                        <p class="truncate text-sm font-semibold text-neutral-900">{{ item.title }}</p>
                        <p class="mt-1 text-sm leading-6 text-slate-600">{{ item.summary }}</p>
                      </div>
                      <span :class="['inline-flex shrink-0 items-center rounded-md px-2 py-1 text-xs font-medium', item.badgeClass]">
                        {{ item.badge }}
                      </span>
                    </div>
                    <div class="mt-3 flex items-center justify-between gap-3">
                      <p class="text-xs text-slate-500">{{ item.meta }}</p>
                      <ArrowRightIcon class="h-4 w-4 text-neutral-300 transition group-hover:text-primary-500" />
                    </div>
                  </button>
                </div>
                <p v-else-if="scanStore.isHistoryLoading" role="status" class="py-8 text-center text-sm text-slate-500">{{ t('scan.history.loading') }}</p>
                <div v-else-if="!scanStore.historyLoadFailed" class="mt-5 py-4">
                  <p class="text-sm font-semibold text-neutral-900">{{ dashboardHomeCopy.activity.emptyTitle }}</p>
                  <p class="mt-2 text-sm leading-6 text-neutral-500">{{ dashboardHomeCopy.activity.emptyDescription }}</p>
                  <button
                    type="button"
                    class="liquid-glass liquid-glass-selected mt-4 inline-flex min-h-11 items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold"
                    @click="startNewScan"
                  >
                    <span>{{ dashboardHomeCopy.activity.emptyCta }}</span>
                    <ArrowRightIcon class="h-4 w-4" />
                  </button>
                </div>
                <button
                  v-if="homeActivityItems.length"
                  type="button"
                  class="liquid-glass mt-4 inline-flex min-h-11 items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold"
                  @click="runHomeAction('history')"
                >
                  <span>{{ dashboardHomeCopy.snapshotCta }}</span>
                  <ArrowRightIcon class="h-4 w-4" />
                </button>
              </div>
            </section>

            <section class="grid items-start gap-5 xl:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)]">
              <div class="home-surface min-w-0 rounded-2xl p-5 sm:p-6">
                <div class="flex items-center justify-between gap-4">
                  <div>
                    <h3 class="text-lg font-semibold text-neutral-900">{{ t('scan.features.title') }}</h3>
                  </div>
                </div>
                <div class="mt-4 grid gap-x-5 gap-y-1 sm:grid-cols-2">
                  <button
                    v-for="card in featureCards"
                    :key="card.key"
                    type="button"
                    :title="card.tooltip"
                    :disabled="card.disabled"
                    :aria-disabled="card.disabled"
                    :class="[
                      'group relative min-w-0 rounded-lg py-4 text-left transition-colors',
                      card.disabled
                        ? 'cursor-not-allowed text-slate-500 grayscale'
                        : 'cursor-pointer hover:bg-primary-50',
                    ]"
                    @click="openFeatureModal(card)"
                  >
                    <div class="flex items-center justify-between">
                      <div class="flex h-8 w-8 items-center justify-center text-slate-500">
                        <component :is="card.icon" class="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span
                        v-if="card.tag"
                        :class="['inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-semibold', card.tagClass || 'bg-neutral-100 text-neutral-500']"
                      >
                        {{ card.tag }}
                      </span>
                    </div>
                    <div class="mt-2">
                      <p class="text-sm font-semibold text-neutral-900">{{ card.title }}</p>
                      <p class="mt-1 text-xs leading-5 text-neutral-500">{{ card.subtitle }}</p>
                    </div>
                  </button>
                </div>
              </div>

              <div class="flex min-w-0 flex-col gap-5">
                <div class="home-surface rounded-2xl p-5 sm:p-6">
                  <h3 class="text-lg font-semibold text-neutral-900">{{ dashboardHomeCopy.actionsTitle }}</h3>
                  <div class="mt-4 divide-y divide-slate-100">
                    <button
                      v-for="item in homeActionItems"
                      :key="item.key"
                      type="button"
                      class="flex min-h-16 w-full items-center justify-between gap-4 rounded-lg px-2 py-4 text-left transition-colors hover:bg-primary-50/70"
                      @click="runHomeAction(item.key)"
                    >
                      <div>
                        <p class="text-sm font-semibold text-neutral-900">{{ item.title }}</p>
                        <p class="mt-1 text-xs leading-5 text-neutral-500">{{ item.description }}</p>
                      </div>
                      <ArrowRightIcon class="h-4 w-4 shrink-0 text-slate-400" />
                    </button>
                  </div>
                </div>

                <section v-if="showIntegrationHub" class="rounded-[2rem] border border-slate-200/70 bg-[#fbfcfa]/95 p-7 shadow-lg shadow-slate-200/80">
                  <h3 class="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">{{ t('scan.integrations.title') }}</h3>
                  <div class="mt-5 flex flex-wrap gap-3">
                    <button
                      v-for="integration in integrationButtons"
                      :key="integration.key"
                      type="button"
                      :class="[
                        'flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold shadow-sm transition',
                        integration.class,
                        integration.isAvailable ? 'hover:-translate-y-0.5 hover:shadow-md' : 'opacity-80',
                      ]"
                      @click="handleIntegrationAction(integration)"
                    >
                      <component :is="integration.icon" class="h-5 w-5" aria-hidden="true" />
                      <span>{{ integration.label }}</span>
                      <span class="rounded-full bg-white/80 px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-600">
                        {{ integration.status }}
                      </span>
                    </button>
                  </div>
                </section>
              </div>
            </section>

            <section v-if="false" class="rounded-4xl border border-slate-200 bg-blue-50/90 px-8 py-8 shadow-sm">
              <div class="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div class="max-w-2xl space-y-2">
                  <span class="inline-flex items-center rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-700">{{ t('scan.educator.badge') }}</span>
                  <h3 class="text-2xl font-semibold tracking-tight text-slate-900">{{ t('scan.educator.title') }}</h3>
                  <p class="text-sm leading-relaxed text-slate-600">
                    {{ t('scan.educator.description') }}
                  </p>
                </div>
                <div class="flex items-center gap-6">
                  <button
                    type="button"
                    class="inline-flex cursor-not-allowed items-center justify-center rounded-full bg-sky-600/70 px-5 py-2 text-sm font-semibold text-white shadow"
                    @click="triggerComingSoon(t('scan.educator.title'))"
                  >
                    {{ t('scan.educator.cta') }}
                  </button>
                  <div class="flex h-20 w-20 items-center justify-center rounded-3xl bg-white shadow-inner">
                    <svg class="h-10 w-10 text-sky-500" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M7 7h10M7 12h6m-6 5h10M9 5l-2 2 2 2M17 5l2 2-2 2" />
                    </svg>
                  </div>
                </div>
              </div>
            </section>

          </div>
        </div>

          <transition name="fade">
            <div
              v-if="isFeatureModalOpen"
              class="fixed inset-0 z-40 flex items-center justify-center bg-slate-900/24 backdrop-blur-sm"
              @click="closeFeatureModal"
            >
              <div
                class="w-full max-w-xl rounded-4xl bg-[#fbfcfa] p-8 shadow-xl shadow-slate-300/35"
                @click.stop
              >
                <div class="space-y-6 text-center">
                  <div class="space-y-2">
                    <h3 class="text-2xl font-semibold tracking-tight text-slate-900">{{ activeFeatureCard?.modalTitle }}</h3>
                    <p class="text-sm text-slate-500">{{ activeFeatureCard?.modalSubtitle }}</p>
                  </div>
                  <div class="flex h-48 items-center justify-center rounded-3xl border border-dashed border-slate-200 bg-slate-50">
                    <span class="text-sm font-semibold text-slate-400">{{ t('scan.featureModal.placeholder') }}</span>
                  </div>
                  <button
                    type="button"
                    :class="[
                      'mx-auto inline-flex items-center justify-center rounded-full px-6 py-2 text-sm font-semibold transition',
                      activeFeatureCard?.buttonVariant === 'free'
                        ? 'bg-emerald-500 text-white hover:bg-emerald-400'
                        : 'bg-slate-900 text-white hover:bg-slate-800',
                    ]"
                    @click="handleFeatureModalAction(activeFeatureCard)"
                  >
                    {{ activeFeatureCard?.buttonLabel }}
                  </button>
                </div>
              </div>
            </div>
          </transition>

        <div v-if="isPanelActive('document')" class="workbench-document-view relative z-0 flex min-h-[calc(100vh-4rem)] flex-col" :class="{ 'has-results': hasResults, 'is-results-collapsed': hasResults && resultPanelCollapsed, 'is-results-entering': resultPanelEntering }">
          <div class="workbench-document-header sticky top-16 z-10 border-b border-neutral-100 bg-white/80 px-6 py-4 backdrop-blur-md transition-all">
            <div class="workbench-header-grid">
              <div class="workbench-mode-controls flex flex-wrap items-center gap-3">
                <div class="workbench-mode-switch liquid-glass relative inline-grid grow grid-cols-2 items-center rounded-full p-1 text-xs font-semibold sm:grow-0" role="group" :aria-label="t('scan.editor.modes.edit') + ' / ' + t('scan.editor.modes.preview')">
                  <span
                    aria-hidden="true"
                    class="workbench-mode-selection liquid-glass liquid-glass-selected"
                    :class="{ 'is-preview': editorMode === 'preview' }"
                  />
                  <button
                    v-for="mode in editorModes"
                    :key="mode.key"
                    type="button"
                    :class="[
                      'mode-button relative min-w-16 whitespace-nowrap rounded-full border border-transparent px-0 py-2 text-center transition-colors duration-200 sm:px-4',
                      editorMode === mode.key ? 'text-primary-700' : 'text-slate-600 hover:text-slate-900',
                    ]"
                    :aria-pressed="editorMode === mode.key"
                    :disabled="mode.key === 'preview' && !hasResults"
                    @click="editorMode = mode.key"
                  >
                    {{ mode.label }}
                  </button>
                </div>
                <button
                  type="button"
                  class="inline-flex items-center rounded-lg border border-transparent bg-transparent px-3 py-1.5 text-xs font-medium text-neutral-500 transition hover:bg-neutral-50 hover:text-primary-600"
                  @click="resetEditor"
                >
                  {{ t('scan.editor.reset') }}
                </button>
              </div>
              <div class="workbench-document-meta flex flex-wrap items-center gap-4 text-xs font-medium text-neutral-400 lg:justify-end">
                <span :class="{ 'text-primary-600': characterCount > 0 && !isOverCharacterLimit, 'text-rose-600': isOverCharacterLimit }">{{ characterUsage }}</span>
                <span class="h-4 w-px bg-neutral-200"></span>
                <span>{{ t('scan.editor.selectedFunctions', { value: selectedFunctionSummary }) }}</span>
                <span v-if="scanStore.lastUploadedFileName" class="inline-flex items-center gap-1.5 rounded-full bg-primary-50 px-2.5 py-1 text-primary-700">
                  <ArrowUpTrayIcon class="h-3 w-3" />
                  {{ scanStore.lastUploadedFileName }}
                </span>
              </div>
            </div>
            <div v-if="scanStore.uploadError || scanStore.analysisError?.message" class="mt-3 space-y-2">
              <p v-if="scanStore.uploadError" class="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm font-medium text-rose-700">
                {{ scanStore.uploadError }}
              </p>
              <p v-if="scanStore.analysisError?.message" class="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm font-medium text-amber-800">
                {{ scanStore.analysisError.message }}
              </p>
            </div>
          </div>

          <div class="workbench-body flex flex-1 flex-col lg:min-h-[calc(100vh-10rem)] lg:flex-row">
            <aside class="workbench-history flex w-full flex-col border-b border-neutral-100 bg-white/75 px-4 py-5 lg:w-72 lg:shrink-0 lg:border-b-0 lg:border-r xl:w-80">
              <div class="flex items-start justify-between gap-3">
                <div>
                  <h2 class="text-sm font-bold text-neutral-900">{{ t('scan.history.conversationTitle') }}</h2>
                </div>
                <button
                  type="button"
                  class="shrink-0 whitespace-nowrap rounded-full border border-neutral-200 bg-white px-3 py-1.5 text-xs font-semibold text-neutral-600 transition hover:border-primary-200 hover:text-primary-700"
                  @click="toggleHistoryManageMode"
                >
                  {{ isHistoryManaging ? t('scan.history.doneManage') : t('scan.history.manage') }}
                </button>
              </div>

              <label class="mt-4 flex items-center gap-2 rounded-2xl border border-neutral-200 bg-white px-3 py-2 text-sm text-neutral-500 shadow-sm">
                <MagnifyingGlassCircleIcon class="h-4 w-4 flex-shrink-0 text-neutral-400" />
                <input
                  v-model="historySearchQuery"
                  type="search"
                  class="min-w-0 flex-1 bg-transparent text-sm font-medium text-neutral-700 outline-none placeholder:text-neutral-400"
                  :placeholder="t('scan.history.searchPlaceholder')"
                />
                <button
                  v-if="historySearchQuery"
                  type="button"
                  class="rounded-full p-1 text-neutral-400 transition hover:bg-neutral-100 hover:text-neutral-700"
                  :title="t('scan.history.clearSearch')"
                  @click="clearHistorySearch"
                >
                  <XMarkIcon class="h-4 w-4" />
                </button>
              </label>

              <button
                type="button"
                :class="[
                  'mt-5 flex w-full items-center gap-3 rounded-2xl border px-3 py-3 text-left text-sm font-semibold transition',
                  activeHistoryId
                    ? 'border-neutral-200 bg-white text-neutral-600 hover:border-primary-200 hover:text-primary-700'
                    : 'border-primary-200 bg-primary-50 text-primary-800 shadow-sm ring-1 ring-primary-100',
                ]"
                @click="startNewScan"
              >
                <span class="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-white text-primary-600 ring-1 ring-primary-100">
                  <PlusIcon class="h-4 w-4" />
                </span>
                <span class="min-w-0">
                  <span class="block">{{ t('scan.history.newConversation') }}</span>
                  <span class="mt-0.5 block text-xs font-medium text-neutral-500">{{ t('scan.history.newConversationHint') }}</span>
                </span>
              </button>

              <div
                v-if="isHistoryManaging"
                class="mt-4 rounded-2xl border border-neutral-200 bg-neutral-50/90 p-3 text-xs text-neutral-600"
              >
                <div class="flex items-center justify-between gap-2">
                  <span>{{ t('scan.history.selectedCount', { value: selectedHistoryIds.length }) }}</span>
                  <button
                    type="button"
                    class="font-semibold text-neutral-700 transition hover:text-primary-700"
                    @click="clearHistorySelection"
                  >
                    {{ t('scan.history.clearSelection') }}
                  </button>
                </div>
                <div class="mt-3 flex gap-2">
                  <button
                    type="button"
                    class="flex-1 rounded-full bg-white px-3 py-2 font-semibold text-neutral-700 ring-1 ring-neutral-200 transition hover:text-rose-700 hover:ring-rose-200 disabled:cursor-not-allowed disabled:opacity-50"
                    :disabled="!selectedHistoryIds.length || isHistoryActionPending"
                    @click="deleteSelectedHistoryRecords"
                  >
                    {{ t('scan.history.deleteSelected') }}
                  </button>
                  <button
                    type="button"
                    class="flex-1 rounded-full bg-white px-3 py-2 font-semibold text-rose-700 ring-1 ring-rose-100 transition hover:bg-rose-50 disabled:cursor-not-allowed disabled:opacity-50"
                    :disabled="!historyRecords.length || isHistoryActionPending"
                    @click="clearAllHistoryRecords"
                  >
                    {{ t('scan.history.clearAll') }}
                  </button>
                </div>
              </div>

              <div class="mt-5 min-h-0 flex-1 overflow-y-auto pr-1">
                <div v-if="scanStore.historyLoadFailed" role="alert" class="mb-3 rounded-xl bg-amber-50 p-3 text-xs text-amber-900">
                  {{ t('scan.history.loadFailed') }}
                  <button type="button" class="ml-2 font-semibold underline" :disabled="scanStore.isHistoryLoading" @click="retryHistoryLoad">
                    {{ t('scan.history.retry') }}
                  </button>
                </div>
                <div v-if="historyRecords.length > 0" class="space-y-2">
                  <div
                    v-for="record in historyRecords"
                    :key="record.id"
                    :class="[
                      'group w-full cursor-pointer rounded-2xl border px-3 py-3 text-left transition',
                      String(record.id) === String(activeHistoryId)
                        ? 'border-primary-200 bg-primary-50 text-neutral-900 shadow-sm ring-1 ring-primary-100'
                        : 'border-neutral-200 bg-white text-neutral-600 hover:border-primary-200 hover:bg-primary-50/40 hover:text-primary-700',
                    ]"
                    @click="loadHistoryRecord(record.id)"
                  >
                    <div class="flex items-start justify-between gap-3">
                      <div class="flex min-w-0 flex-1 items-start gap-2">
                        <input
                          v-if="isHistoryManaging"
                          type="checkbox"
                          class="mt-1 h-4 w-4 rounded border-neutral-300 text-primary-600 focus:ring-primary-500"
                          :checked="isHistorySelected(record.id)"
                          @click.stop
                          @change="toggleHistorySelection(record.id)"
                        />
                        <button
                          type="button"
                          :class="[
                            'mt-0.5 rounded-full p-1 transition',
                            record.isPinned
                              ? 'bg-amber-50 text-amber-500 ring-1 ring-amber-100'
                              : 'text-neutral-300 hover:bg-neutral-100 hover:text-amber-500',
                          ]"
                          :title="record.isPinned ? t('scan.history.unpin') : t('scan.history.pin')"
                          @click.stop="togglePinnedHistory(record)"
                        >
                          <StarIcon class="h-4 w-4" :class="{ 'fill-current': record.isPinned }" />
                        </button>
                        <div class="min-w-0 flex-1">
                          <div v-if="String(record.id) === String(renamingHistoryId)" class="flex items-center gap-1" @click.stop>
                            <input
                              v-model="renameHistoryDraft"
                              class="min-w-0 flex-1 rounded-lg border border-primary-200 bg-white px-2 py-1 text-sm font-semibold text-neutral-800 outline-none focus:ring-2 focus:ring-primary-100"
                              @keydown.enter.prevent="confirmRenameHistory"
                              @keydown.esc.prevent="cancelRenameHistory"
                            />
                            <button
                              type="button"
                              class="rounded-full p-1 text-emerald-600 transition hover:bg-emerald-50"
                              :title="t('scan.history.saveRename')"
                              @click.stop="confirmRenameHistory"
                            >
                              <CheckIcon class="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              class="rounded-full p-1 text-neutral-400 transition hover:bg-neutral-100 hover:text-neutral-700"
                              :title="t('scan.history.cancelRename')"
                              @click.stop="cancelRenameHistory"
                            >
                              <XMarkIcon class="h-4 w-4" />
                            </button>
                          </div>
                          <p v-else class="line-clamp-2 text-sm font-semibold leading-5">{{ resolveHistoryTitle(record) }}</p>
                        </div>
                      </div>
                      <span
                        v-if="record.analysis?.summary"
                        class="mt-0.5 flex-shrink-0 rounded-full bg-white px-2 py-0.5 text-[11px] font-bold text-primary-700 ring-1 ring-primary-100"
                      >
                        {{ collapseSummaryForDisplay(record.analysis.summary).ai }}%
                      </span>
                    </div>
                    <p class="mt-1 text-xs leading-5 text-neutral-500">{{ formatHistorySummary(record) }}</p>
                    <div class="mt-2 flex items-center justify-between gap-2">
                      <p class="text-[11px] text-neutral-400">{{ formatHistoryTimestamp(record.createdAt) }}</p>
                      <div class="flex items-center gap-1 opacity-0 transition group-hover:opacity-100 group-focus-within:opacity-100">
                        <button
                          type="button"
                          class="rounded-full p-1.5 text-neutral-400 transition hover:bg-white hover:text-primary-700"
                          :title="t('scan.history.rename')"
                          @click.stop="startRenameHistory(record)"
                        >
                          <PencilSquareIcon class="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          class="rounded-full p-1.5 text-neutral-400 transition hover:bg-white hover:text-rose-600"
                          :title="t('scan.history.delete')"
                          @click.stop="deleteSingleHistoryRecord(record)"
                        >
                          <TrashIcon class="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
                <p v-else-if="scanStore.isHistoryLoading" role="status" class="p-5 text-center text-xs text-neutral-500">{{ t('scan.history.loading') }}</p>
                <div v-else-if="!scanStore.historyLoadFailed" class="rounded-2xl border border-dashed border-neutral-200 bg-neutral-50/80 p-5 text-center">
                  <p class="text-sm font-semibold text-neutral-600">{{ t('scan.history.emptyTitle') }}</p>
                  <p class="mt-2 text-xs leading-5 text-neutral-500">{{ historySearchQuery ? t('scan.history.emptySearch') : t('scan.history.empty') }}</p>
                </div>
              </div>

              <p class="mt-4 rounded-2xl border border-neutral-100 bg-neutral-50/80 px-3 py-3 text-xs leading-5 text-neutral-500">
                {{ authStore.isAuthenticated ? t('scan.history.cloudHint') : t('scan.history.localHint') }}
              </p>
            </aside>

            <section class="workbench-document relative min-w-0 flex-1 px-6 py-8">
              <div class="document-paper flex min-h-[30rem] flex-col overflow-hidden rounded-2xl bg-white shadow-premium ring-1 ring-neutral-200/50 transition-all lg:min-h-[calc(100vh-14rem)]">
                <div class="relative flex-1 overflow-hidden">
                  <div
                    v-show="editorMode === 'edit'"
                    ref="editorRef"
                    class="editor-surface h-full w-full outline-none p-8 font-serif text-lg leading-loose text-neutral-800 placeholder-neutral-300"
                    contenteditable="true"
                    :data-placeholder="t('scan.editor.placeholder')"
                    @input="onEditorInput"
                    @paste="onEditorPaste"
                    @focus="editorMode = 'edit'"
                    @dragenter.prevent="onDragEnter"
                    @dragover.prevent="onDragOver"
                    @dragleave.prevent="onDragLeave"
                    @drop.prevent="onDrop"
                  ></div>
                  <div
                    v-show="editorMode === 'preview'"
                    class="preview-surface h-full w-full overflow-y-auto p-8 font-serif text-lg leading-loose"
                  >
                    <div v-if="hasResults">
                      <p
                        v-if="resultHasMergedBlocks"
                        class="mb-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-800"
                      >
                        {{ mergedDetectionNotice }}
                      </p>
                      <div ref="previewContentRef" v-html="resultPreviewHtml"></div>
                    </div>
                    <div v-else class="flex h-full items-center justify-center">
                      <div class="text-center space-y-2">
                        <DocumentTextIcon class="h-12 w-12 text-neutral-200 mx-auto" />
                        <p class="text-sm text-neutral-400">{{ t('scan.editor.previewEmpty') }}</p>
                      </div>
                    </div>
                  </div>
                  <div
                    v-if="dragActive"
                    class="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-primary-400 bg-primary-50/90 text-primary-600 backdrop-blur-sm transition-all"
                  >
                    <ArrowUpTrayIcon class="mb-4 h-12 w-12" />
                    <p class="text-lg font-semibold">{{ t('scan.editor.dropTitle') }}</p>
                    <p class="mt-2 text-sm opacity-80">{{ t('scan.editor.dropSubtitle') }}</p>
                  </div>
                </div>
                <!-- Autosave indicator removed or minimal -->
              </div>
              <input
                ref="fileInput"
                type="file"
                class="hidden"
                accept=".txt,.md,.docx,.pdf,.json,.csv,.yaml,.yml,.tex,.tax"
                @change="onFileChange"
              />
            </section>

            <aside class="workbench-results flex w-full min-h-[24rem] flex-col border-t border-neutral-100 bg-white lg:min-h-[calc(100vh-14rem)] lg:w-[24rem] lg:shrink-0 lg:border-t-0 lg:border-l xl:w-[28rem]">
              <button
                v-if="hasResults" ref="resultToggleRef" type="button" data-testid="result-panel-toggle"
                class="result-panel-toggle" :aria-expanded="!resultPanelCollapsed" aria-controls="result-panel-content"
                :aria-label="t(resultPanelCollapsed ? 'scan.results.expandPanel' : 'scan.results.collapsePanel')"
                :title="t(resultPanelCollapsed ? 'scan.results.expandPanel' : 'scan.results.collapsePanel')"
                @click="toggleResultPanel"
              ><ChevronDoubleLeftIcon v-if="resultPanelCollapsed" class="h-5 w-5" aria-hidden="true" /><ChevronDoubleRightIcon v-else class="h-5 w-5" aria-hidden="true" /></button>
              <div class="result-panel-viewport">
              <div id="result-panel-content" ref="resultPanelRef" class="result-panel-frame flex h-full flex-col" :inert="hasResults && resultPanelCollapsed ? '' : undefined" :aria-hidden="hasResults && resultPanelCollapsed ? 'true' : undefined">
                <div class="flex flex-1 flex-col px-6 py-5">
                  <div class="mb-3 flex items-center justify-between gap-3">
                    <div>
                      <h2 class="text-base font-bold tracking-tight text-neutral-900">{{ t(hasResults ? 'scan.results.title' : 'scan.results.menuTitle') }}</h2>
                      <p v-if="!hasResults" class="text-xs text-slate-500">{{ t('scan.results.menuSubtitle') }}</p>
                    </div>
                    <div v-if="hasResults" class="flex shrink-0 flex-wrap items-center justify-end gap-2">
                    <button type="button" data-testid="result-evidence" class="liquid-glass rounded-full px-3 py-2 text-xs font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-500" @click="openResultDetail">{{ t('scan.results.evidenceTitle') }}</button>
                    <button
                      v-if="hasResults"
                      type="button"
                      data-testid="result-export"
                      class="liquid-glass inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-2 text-xs font-semibold"
                      :title="authStore.isAuthenticated ? t('scan.results.exportHint') : t('scan.results.exportLockedHint')"
                      :disabled="isExportingReport"
                      :aria-busy="isExportingReport"
                      @click="exportReport"
                    >
                      <ArrowPathIcon v-if="isExportingReport" class="h-4 w-4 animate-spin" aria-hidden="true" />
                      <DocumentArrowDownIcon v-else class="h-4 w-4" aria-hidden="true" />
                      {{ t(isExportingReport ? 'scan.results.exporting' : 'scan.results.export') }}
                    </button>
                    </div>
                  </div>
                  <div class="quota-summary text-xs" :class="hasResults ? 'order-last mt-4 border-t border-neutral-100 pt-3' : 'mt-4 rounded-xl border border-neutral-100 bg-neutral-50/50 p-4'">
                    <div class="flex items-center justify-between mb-2">
                       <p class="font-semibold text-slate-600">{{ t('scan.results.quota') }}</p>
                       <span v-if="isQuotaReady" class="font-mono text-neutral-600">{{ quotaRemainingDisplay }} / {{ quotaLimitDisplay }}</span>
                       <span v-else-if="isQuotaLoading" class="animate-pulse text-neutral-400">{{ t('scan.results.loading') }}</span>
                       <span v-else class="text-rose-500">{{ t('scan.results.error') }}</span>
                    </div>
                    <div v-if="!hasResults" class="h-1.5 w-full overflow-hidden rounded-full bg-neutral-200">
                      <div class="h-full rounded-full bg-primary-600 transition-all duration-500" :style="{ width: quotaPercentage + '%' }"></div>
                    </div>
                    <p v-if="!hasResults" class="mt-2 text-xs text-slate-500">{{ t('scan.results.quotaHint') }}</p>
                  </div>
                  <div
                    v-if="editorMode === 'edit' && (!hasResults || !canStartScan)"
                    class="scan-readiness mt-3 rounded-xl border px-4 py-3 text-xs"
                    :class="
                      canStartScan
                        ? 'border-emerald-200 bg-emerald-50/80 text-emerald-700'
                        : 'border-rose-200 bg-rose-50/80 text-rose-700'
                    "
                  >
                    <div class="flex items-center justify-between gap-3">
                      <span class="font-semibold">
                        {{ t('scan.toolbar.start') }}
                      </span>
                      <span class="font-mono">
                        {{ scanReadinessCounter }}
                      </span>
                    </div>
                    <p class="mt-2 leading-5" aria-live="polite">
                      {{ scanReadinessMessage }}
                    </p>
                    <button
                      v-if="preflightStatus === 'error' || isRecoveringGuestPreflight"
                      type="button"
                      :disabled="isRecoveringGuestPreflight"
                      class="mt-2 font-semibold underline underline-offset-2"
                      @click="retryLengthPreflight"
                    >{{ t(canRecoverGuestPreflight ? 'scan.editor.preflightSessionRetry' : 'scan.editor.preflightRetry') }}</button>
                  </div>

                  <div v-if="!hasResults" class="mt-8 space-y-8">
                    <div class="space-y-6">
                      <div class="space-y-3">
                         <h3 class="text-xs font-bold uppercase tracking-widest text-neutral-400">{{ t('scan.results.verification') }}</h3>
                         <div class="grid grid-cols-2 gap-3">
                           <template v-for="option in functionOptions" :key="option.key">
                             <button
                               v-if="['scan', 'citation'].includes(option.key)"
                               type="button"
                               :class="[
                                 'group flex flex-col items-center justify-center gap-3 rounded-xl border p-4 text-xs font-semibold transition-all duration-200',
                                 isComingSoonFunction(option.key) ? 'cursor-not-allowed opacity-40 grayscale' : 'hover:shadow-md hover:-translate-y-0.5',
                                 isFunctionSelected(option.key)
                                   ? 'bg-primary-50 border-primary-500 text-primary-700 ring-1 ring-primary-500 shadow-sm'
                                   : 'bg-white border-neutral-200 text-neutral-600 hover:border-primary-300 hover:bg-neutral-50',
                               ]"
                               :aria-disabled="isComingSoonFunction(option.key)"
                               @click="toggleFunction(option.key)"
                             >
                               <component :is="option.icon" :class="['h-6 w-6 transition-transform group-hover:scale-110', isFunctionSelected(option.key) ? 'text-primary-600' : 'text-neutral-400']" />
                               <span class="text-center">{{ option.label }}</span>
                             </button>
                           </template>
                         </div>
                      </div>
                      
                      <div class="space-y-3">
                        <h3 class="text-xs font-bold uppercase tracking-widest text-neutral-400">{{ t('scan.results.enhancement') }}</h3>
                         <div class="grid grid-cols-2 gap-3">
                           <template v-for="option in functionOptions" :key="option.key">
                             <button
                               v-if="['polish', 'translate'].includes(option.key)"
                               type="button"
                               :class="[
                                 'group flex flex-col items-center justify-center gap-3 rounded-xl border p-4 text-xs font-semibold transition-all duration-200',
                                 isComingSoonFunction(option.key) ? 'cursor-not-allowed opacity-40 grayscale' : 'hover:shadow-md hover:-translate-y-0.5',
                                 isFunctionSelected(option.key)
                                   ? 'bg-primary-50 border-primary-500 text-primary-700 ring-1 ring-primary-500 shadow-sm'
                                   : 'bg-white border-neutral-200 text-neutral-600 hover:border-primary-300 hover:bg-neutral-50',
                               ]"
                               :aria-disabled="isComingSoonFunction(option.key)"
                               @click="toggleFunction(option.key)"
                             >
                               <component :is="option.icon" :class="['h-6 w-6 transition-transform group-hover:scale-110', isFunctionSelected(option.key) ? 'text-primary-600' : 'text-neutral-400']" />
                               <span class="text-center">{{ option.label }}</span>
                             </button>
                           </template>
                         </div>
                      </div>
                    </div>
                  </div>

                  <div v-else class="space-y-3">
                    <p
                      v-if="resultTextMismatch"
                      role="status"
                      data-testid="incomplete-text-notice"
                      class="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-800"
                    >{{ t('scan.results.incompleteTextNotice') }} {{ t('scan.results.exportSnapshotNotice') }}</p>
                    <div class="analysis-summary relative overflow-hidden rounded-2xl border border-neutral-100 bg-white p-4 shadow-premium ring-1 ring-black/5">
                       <div class="relative z-10">
                         <div class="mb-3 flex items-center justify-between gap-2">
                           <h3 class="text-sm font-bold text-neutral-900 uppercase tracking-wider">{{ t('scan.results.summary.title') }}</h3>
                           <span class="rounded-full bg-neutral-100 px-2.5 py-1 text-[10px] font-semibold text-slate-600 ring-1 ring-slate-200/60">{{ modelVersionLabel }}</span>
                         </div>
                         
                         <div class="mb-3 flex items-end gap-3">
                           <span class="text-6xl font-bold tracking-tighter leading-none text-neutral-900">{{ resultDisplaySummary.ai }}%</span>
                           <span class="text-lg font-medium text-neutral-500 mb-1.5">{{ t('scan.results.summary.label') }}</span>
                         </div>

                         <div class="space-y-4">
                           <div class="space-y-1.5">
                             <div class="flex justify-between text-xs font-semibold">
                               <span class="text-neutral-600">{{ t('scan.results.summary.ai') }}</span>
                               <span class="text-neutral-900">{{ resultDisplaySummary.ai }}%</span>
                             </div>
                             <div class="analysis-track h-1.5 w-full overflow-hidden rounded-full">
                               <div class="analysis-bar-ai h-full" :style="{ width: resultDisplaySummary.ai + '%' }"></div>
                             </div>
                           </div>

                           <div class="space-y-1.5">
                             <div class="flex justify-between text-xs font-semibold">
                               <span class="text-neutral-600">{{ t('scan.results.summary.human') }}</span>
                               <span class="text-neutral-900">{{ resultDisplaySummary.human }}%</span>
                             </div>
                             <div class="analysis-track h-1.5 w-full overflow-hidden rounded-full">
                               <div class="analysis-bar-human h-full" :style="{ width: resultDisplaySummary.human + '%' }"></div>
                             </div>
                           </div>
                         </div>
                       </div>
                    </div>

                    <div data-testid="result-segments" class="result-inspector pt-3">
                      <div role="tablist" :aria-label="t('scan.results.title')" class="result-view-switch liquid-glass relative grid grid-cols-2 gap-1 rounded-full p-1">
                        <span aria-hidden="true" class="workbench-mode-selection liquid-glass liquid-glass-selected" :class="{ 'is-preview': resultView === 'corpus' }" />
                        <button
                          v-for="(tab, index) in resultViewTabs" :id="`result-view-${tab.key}`" :key="tab.key"
                          type="button" role="tab" :aria-selected="resultView === tab.key" :aria-controls="`result-panel-${tab.key}`"
                          :tabindex="resultView === tab.key ? 0 : -1"
                          class="relative z-10 rounded-full px-3 py-3 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500"
                          :class="resultView === tab.key ? 'text-primary-700' : 'text-slate-600 hover:text-slate-900'"
                          @click="selectResultView(tab.key)" @keydown="onResultTabKeydown($event, index)"
                        >{{ tab.label }}</button>
                      </div>
                      <div v-if="resultView === 'scan'" id="result-panel-scan" role="tabpanel" aria-labelledby="result-view-scan" class="space-y-3 pt-5">
                        <p v-if="resultHasMergedBlocks" class="rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-800">{{ t('scan.results.mergeNotice') }}</p>
                        <article
                          v-for="(sentence, index) in scanStore.result.sentences" :key="sentence.id"
                          class="result-paragraph overflow-hidden rounded-2xl border text-sm"
                          :class="[highlightBorderClass(sentence), isSentenceResultActive(sentence) ? 'ring-2 ring-slate-300/80' : '']"
                          @mouseenter="setActiveSentence(getSentenceDefaultActiveId(sentence))" @mouseleave="clearActiveSentence"
                        >
                          <button
                            type="button" class="w-full p-4 text-left focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary-500"
                            :aria-expanded="expandedSentenceIds.includes(sentence.id)" :aria-controls="`result-paragraph-${index}`"
                            @click="toggleResultSentence(sentence)">
                            <span class="flex items-center justify-between gap-3">
                              <span class="font-semibold text-slate-700">{{ sentenceDisplayLabels[index] }}</span>
                              <span class="flex items-center gap-2">
                                <span v-if="sentence.type !== 'metadata'" class="text-xs font-medium text-slate-600">{{ formatSentenceProbabilityLabel(sentence) }}</span>
                                <ChevronDownIcon class="h-4 w-4 shrink-0 text-slate-600 transition-transform motion-reduce:transition-none" :class="{ 'rotate-180': expandedSentenceIds.includes(sentence.id) }" />
                              </span>
                            </span>
                            <span v-if="!expandedSentenceIds.includes(sentence.id)" class="mt-2 line-clamp-2 leading-relaxed text-slate-800">{{ sentence.text }}</span>
                          </button>
                          <div v-if="expandedSentenceIds.includes(sentence.id)" :id="`result-paragraph-${index}`" class="px-4 pb-4">
                            <div class="result-sentence-text min-w-0 space-y-3" @mouseover="setActiveSentenceFromResultParagraph($event, sentence)" v-html="formatHighlightedSentence(sentence)" />
                            <div
                              v-if="sentence.type !== 'metadata'" class="mt-4 border-t border-current/10 pt-3"
                              data-testid="paragraph-features" :data-status="paragraphEvidence.get(sentence.id)?.status ?? 'unavailable'">
                              <h3 class="font-semibold text-slate-700">{{ t('scan.results.paragraphFeatures') }}</h3>
                              <p
                                v-if="paragraphEvidence.get(sentence.id)?.route" class="mt-1 text-xs leading-5 text-slate-500"
                                data-testid="paragraph-evidence-route">{{ formatParagraphRoute(paragraphEvidence.get(sentence.id).route) }}</p>
                              <ul v-if="paragraphEvidence.get(sentence.id)?.observations?.length" class="mt-1 space-y-1 text-xs leading-5 text-slate-600">
                                <li
                                  v-for="(observation, observationIndex) in paragraphEvidence.get(sentence.id).observations" :key="observationIndex"
                                  data-testid="paragraph-evidence-observation" :data-metric="observation.metric">
                                  <span>{{ formatParagraphObservation(observation) }}</span>
                                  <span v-if="observation.basis.sentenceCount != null && observation.value !== null" class="ml-1 text-slate-500">{{ t('scan.results.paragraphEvidence.sentenceCount', { count: observation.basis.sentenceCount }) }}</span>
                                  <span v-for="reason in observation.reasons" :key="reason" class="ml-1 text-slate-500">{{ paragraphEvidenceReason(reason) }}</span>
                                </li>
                              </ul>
                              <div
                                v-if="paragraphEvidence.get(sentence.id)?.reasons?.length || !paragraphEvidence.has(sentence.id)" role="status"
                                data-testid="paragraph-evidence-status" class="mt-1 text-xs leading-5 text-slate-500">
                                <p v-for="reason in paragraphEvidence.get(sentence.id)?.reasons ?? ['source_unavailable']" :key="reason">{{ paragraphEvidenceReason(reason) }}</p>
                              </div>
                            </div>
                          </div>
                        </article>
                        <button v-if="availableResultTabs.length > 1" type="button" class="text-sm font-semibold text-primary-700 underline underline-offset-4" @click="openResultDetail">{{ t('scan.results.legacyResults') }}</button>
                      </div>
                      <div v-else id="result-panel-corpus" role="tabpanel" aria-labelledby="result-view-corpus" class="pt-5">
                        <p class="text-sm leading-6 text-slate-500">{{ t('scan.results.corpusHint') }}</p>
                        <div v-if="corpusMatches.length" data-testid="corpus-preview-expressions" class="mt-4 divide-y divide-slate-100">
                          <div v-for="group in corpusMatches" :key="group.expression" class="py-3 first:pt-0">
                            <button
                              type="button" class="corpus-expression-button max-w-full rounded-lg px-3 py-2 text-left text-sm font-medium leading-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500"
                              :class="{ 'is-active': activeCorpusMatch?.expression === group.expression }" :aria-pressed="activeCorpusMatch?.expression === group.expression"
                              data-testid="corpus-preview-expression" @click="focusPreviewCorpusOccurrence(group.expression, 0, true)">{{ group.expression }}</button>
                            <div v-if="activeCorpusMatch?.expression === group.expression && group.occurrences.length > 1" class="mt-3 flex items-center gap-3 text-xs text-slate-600">
                              <button type="button" data-testid="corpus-preview-previous" :disabled="activeCorpusMatch.index === 0" class="rounded px-2 py-1 font-semibold disabled:opacity-40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-500" @click="focusPreviewCorpusOccurrence(group.expression, activeCorpusMatch.index - 1)">{{ t('scan.evidence.corpusExpressions.previous') }}</button>
                              <span role="status" data-testid="corpus-preview-position">{{ t('scan.evidence.corpusExpressions.position', { current: activeCorpusMatch.index + 1, total: group.occurrences.length }) }}</span>
                              <button type="button" data-testid="corpus-preview-next" :disabled="activeCorpusMatch.index === group.occurrences.length - 1" class="rounded px-2 py-1 font-semibold disabled:opacity-40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-500" @click="focusPreviewCorpusOccurrence(group.expression, activeCorpusMatch.index + 1)">{{ t('scan.evidence.corpusExpressions.next') }}</button>
                            </div>
                          </div>
                        </div>
                        <p v-else role="status" data-testid="corpus-preview-empty" class="mt-6 text-sm leading-6 text-slate-600">{{ t('scan.results.corpusEmpty') }}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              </div>
            </aside>

          </div>
          <div class="workbench-toolbar pointer-events-none fixed bottom-6 left-1/2 z-30 flex w-full max-w-3xl -translate-x-1/2 px-4" :class="{ 'translate-y-24 opacity-0': !isPanelActive('document') }">
            <div class="liquid-glass toolbar-glass relative pointer-events-auto flex w-full flex-col items-center justify-between gap-2 rounded-2xl px-3 py-2 sm:flex-row sm:gap-4 sm:rounded-full sm:pl-5">
              <div class="flex items-center gap-1">
                <button type="button" class="toolbar-button rounded-lg p-2 text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900 transition-colors" @click="applyCommand('bold')"><span class="font-bold">B</span></button>
                <button type="button" class="toolbar-button italic rounded-lg p-2 text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900 transition-colors" @click="applyCommand('italic')">I</button>
                <button type="button" class="toolbar-button underline rounded-lg p-2 text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900 transition-colors" @click="applyCommand('underline')">U</button>
                <div class="mx-2 h-4 w-px bg-neutral-200"></div>
                <button type="button" class="toolbar-button gap-1.5 rounded-lg p-2 text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900 transition-colors" @click="applyCommand('insertUnorderedList')"><ListBulletIcon class="h-4 w-4" />{{ t('scan.toolbar.bulleted') }}</button>
                <label class="sr-only" for="font-size">{{ t('scan.toolbar.fontSize') }}</label>
                <!-- Simplified select for aesthetic -->
                 <BaseListbox
                    button-id="font-size"
                    v-model="fontSizeSelection"
                    :options="fontSizeOptions"
                    :placeholder="t('scan.toolbar.fontSize')"
                    :aria-label="t('scan.toolbar.fontSize')"
                    button-class="toolbar-font-size text-xs font-medium text-neutral-600 hover:text-neutral-900"
                    options-class="liquid-glass toolbar-font-options"
                    display-class="text-xs"
                    @update:model-value="onFontSizeChange"
                  />
              </div>
              <div class="flex items-center gap-3">
                <button type="button" class="group flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-neutral-600 hover:bg-white/60 transition-colors" @click="triggerUpload">
                  <ArrowUpTrayIcon class="h-4 w-4 text-neutral-400 group-hover:text-neutral-600" />
                  {{ t('scan.toolbar.upload') }}
                </button>
                <button
                  type="button"
                  :disabled="isScanning || !canStartScan"
                  class="liquid-glass liquid-glass-selected inline-flex items-center gap-2 whitespace-nowrap rounded-full pl-4 pr-5 py-2.5 text-sm font-semibold"
                  :aria-busy="isScanning"
                  @click="handleScan"
                >
                  <svg
                    v-if="isScanning"
                    class="h-4 w-4 animate-spin"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"></path>
                  </svg>
                  <PlayIcon v-else class="h-4 w-4" />
                  {{ isScanning ? t('scan.toolbar.scanning') : t('scan.toolbar.start') }}
                </button>
              </div>
            </div>
          </div>
        </div>

        <div v-else-if="isPanelActive('profile')" class="public-theme flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <div class="mx-auto w-full max-w-4xl">
            <ProfilePanel />
          </div>
        </div>

        <div v-else-if="isPanelActive('qa')" class="public-theme flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <div class="mx-auto w-full max-w-5xl">
            <QAPanel />
          </div>
        </div>


      </main>
    </div>
    <TransitionRoot as="template" :show="isResultDetailOpen && hasResults" @after-leave="restoreEvidenceTriggerFocus">
      <Dialog class="relative z-50" @close="closeResultDetail">
        <TransitionChild as="template" enter="transition-opacity duration-200 motion-reduce:transition-none" enter-from="opacity-0" enter-to="opacity-100" leave="transition-opacity duration-150 motion-reduce:transition-none" leave-from="opacity-100" leave-to="opacity-0">
          <div class="fixed inset-0 bg-slate-950/25 backdrop-blur-sm" aria-hidden="true" />
        </TransitionChild>
        <div class="fixed inset-0 overflow-y-auto">
          <div class="flex min-h-full items-center justify-center p-4">
            <TransitionChild as="template" enter="transition duration-200 ease-out motion-reduce:transition-none" enter-from="opacity-0 translate-y-3" enter-to="opacity-100 translate-y-0" leave="transition duration-150 motion-reduce:transition-none" leave-from="opacity-100 translate-y-0" leave-to="opacity-0 translate-y-3">
              <DialogPanel class="flex max-h-[85dvh] w-full max-w-xl flex-col overflow-hidden rounded-2xl bg-white font-sans shadow-2xl" data-testid="evidence-dialog">
                <header class="flex items-center justify-between gap-4 border-b border-neutral-100 px-6 py-5">
                  <DialogTitle class="text-lg font-semibold text-neutral-950">{{ t('scan.results.evidenceTitle') }}</DialogTitle>
                  <button type="button" data-testid="evidence-close" class="rounded-full px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-500" @click="closeResultDetail">{{ t('scan.results.closeDetail') }}</button>
                </header>
                <div class="overflow-y-auto px-6 py-5">
                  <nav v-if="availableResultTabs.length > 1" class="mb-5 flex flex-wrap gap-2" :aria-label="t('scan.results.legacyResults')">
                    <button v-for="tab in availableResultTabs" :key="tab.key" type="button" :aria-pressed="activeResultTab === tab.key" class="rounded-full px-3 py-2 text-sm" :class="activeResultTab === tab.key ? 'bg-primary-50 text-primary-700' : 'text-slate-600'" @click="activeResultTab = tab.key">{{ tab.key === 'scan' ? t('scan.results.evidenceTitle') : tab.label }}</button>
                  </nav>
                  <p v-if="activeResultTab === 'scan'" data-testid="paragraph-evidence-empty" class="text-sm leading-7 text-slate-600">{{ t('scan.results.evidenceEmpty') }}</p>
              <div v-else-if="activeResultTab === 'translate'" class="space-y-3">
                <p class="text-xs font-semibold text-slate-500">{{ t('scan.results.translation') }}</p>
                <div class="rounded-3xl bg-slate-50 p-5 text-sm leading-relaxed text-slate-700 whitespace-pre-line break-words">
                  {{ scanStore.result.translation }}
                </div>
              </div>

              <div v-else-if="activeResultTab === 'polish'" class="space-y-4">
                <p class="text-xs font-semibold text-slate-500">{{ t('scan.results.polish') }}</p>
                <div class="rounded-3xl border border-slate-200 bg-white p-5 text-sm whitespace-pre-line break-words text-slate-700">
                  {{ scanStore.result.polish }}
                </div>
                <button
                  type="button"
                  class="inline-flex items-center rounded-full bg-primary-600 px-4 py-2 text-xs font-semibold text-white hover:bg-primary-500"
                  @click="applyPolishSuggestion(scanStore.result.polish)"
                >
                  {{ t('scan.results.apply') }}
                </button>
              </div>

              <div v-else-if="activeResultTab === 'citation'" class="space-y-4">
                <p class="text-xs font-semibold text-slate-500">{{ t('scan.results.citation') }}</p>
                <div
                  v-for="item in scanStore.result.citations"
                  :key="item.id"
                  class="rounded-3xl border border-slate-200 bg-white p-5 text-sm break-words"
                >
                  <p class="text-slate-700">{{ item.text }}</p>
                  <p v-if="item.source" class="mt-2 text-xs text-slate-500">{{ item.source }}</p>
                </div>
                <p class="text-[11px] text-slate-400">{{ t('scan.results.citationHint') }}</p>
              </div>
                </div>
              </DialogPanel>
            </TransitionChild>
          </div>
        </div>
      </Dialog>
    </TransitionRoot>
    <LoginPromptModal
      :open="showLoginModal"
      :message="loginMessage"
      :login-to="loginPromptLoginTo"
      :register-to="loginPromptRegisterTo"
      @close="showLoginModal = false"
    />
  </div>
</template>

<script setup>
import { computed, h, markRaw, nextTick, onBeforeUnmount, onMounted, ref, shallowReactive, watch } from 'vue';
import { Dialog, DialogPanel, DialogTitle, TransitionChild, TransitionRoot } from '@headlessui/vue';
import { executeTransition, usePreferredReducedMotion } from '@vueuse/core';
import { useRoute, useRouter } from 'vue-router';
import {
  ArrowUpTrayIcon,
  ArrowPathIcon,
  ListBulletIcon,
  BoltIcon,
  BookOpenIcon,
  BookmarkSquareIcon,
  CommandLineIcon,
  DocumentMagnifyingGlassIcon,
  DocumentTextIcon,
  DocumentArrowDownIcon,
  HomeIcon,
  MagnifyingGlassCircleIcon,
  LanguageIcon,
  PaintBrushIcon,
  PencilSquareIcon,
  Cog6ToothIcon,
  QuestionMarkCircleIcon,
  PlusIcon,
  StarIcon,
  TrashIcon,
  CheckIcon,
  XMarkIcon,
  SparklesIcon,
  Squares2X2Icon,
  ShieldCheckIcon,
  AcademicCapIcon,
  UserGroupIcon,
  ArrowRightIcon,
  PlayIcon,
  ChevronDownIcon,
  ChevronDoubleLeftIcon,
  ChevronDoubleRightIcon,
} from '@heroicons/vue/24/outline';
import AppHeader from '../sections/AppHeader.vue';
import LoginPromptModal from '../components/common/LoginPromptModal.vue';
import BaseListbox from '../components/common/BaseListbox.vue';
import ProfilePanel from '../components/dashboard/ProfilePanel.vue';
import QAPanel from '../components/dashboard/QAPanel.vue';
import OnboardingStepsBar from '../components/dashboard/OnboardingStepsBar.vue';
import { useI18n } from '../i18n';
import { clearGuestToken, ensureGuestToken, getGuestSessionId, getStoredGuestToken } from '../api/modules/auth';
import { extractApiErrorCode } from '../api/client';
import { fetchQuota } from '../api/modules/quota';
import { preflightText } from '../api/modules/scan';
import { exportPdfReport as requestPdfReport } from '../api/modules/reports';
import { useAuthStore } from '../store/auth';
import { useScanStore } from '../store/scan';
import { clampProbability, getProbabilityCardClasses, getProbabilityTextClasses } from '../utils/detectionStyles';
import { getCorpusExpressionMatches } from '../utils/corpusExpressionMatches';
import { codePointToUtf16Offsets, paragraphLines } from '../utils/sourceText';
import {
  buildHighlightedPreviewHtml,
  buildCorpusPreviewHtml,
  buildSentenceDisplayLabels,
  buildSentenceParagraphLinkId,
  escapeHtml,
  extractTextFromHtml,
  hasTextContentMismatch,
  hasTextMismatch,
  plainTextToHtml,
  sanitizeHtmlForEditor,
} from '../utils/editorContent';
import { showComingSoon, showToast } from '../utils/toast';
import { countCharacters, countVisibleCharacters, formatShortTextMessage, getShortTextEstimate } from '../utils/detectionLength';
import { useDetectionPreflight } from '../utils/useDetectionPreflight';

const authStore = useAuthStore();
const scanStore = useScanStore();
if (!authStore.isAuthenticated && typeof window !== 'undefined') {
  scanStore.activateGuestSession(getGuestSessionId(getStoredGuestToken()));
}
const router = useRouter();
const route = useRoute();
const { t, locale } = useI18n();

const editorRef = ref(null);
const previewContentRef = ref(null);
const resultToggleRef = ref(null);
const resultPanelRef = ref(null);
const resultPanelCollapsed = ref(false);
const resultPanelEntering = ref(false);
let resultEnterFrame = 0;
const cancelResultEnter = () => {
  cancelAnimationFrame(resultEnterFrame);
  resultEnterFrame = 0;
};
const toggleResultPanel = () => {
  cancelResultEnter();
  resultPanelEntering.value = false;
  if (!resultPanelCollapsed.value) resultToggleRef.value?.focus({ preventScroll: true });
  resultPanelCollapsed.value = !resultPanelCollapsed.value;
};
const fileInput = ref(null);
const newMenuRef = ref(null);
const newMenuButtonRef = ref(null);
const activeFeatureCard = ref(null);
const activeQuote = ref('');
const showOnboarding = ref(false);
const onboardingSteps = ref([]);
const onboardingStorageKey = 'ai-detector-onboarding-v1';
const fontSizeSelection = ref('');
const localText = ref(scanStore.inputText || '');

const editorMode = ref('edit');
const isScanning = ref(false);
const isExportingReport = ref(false);
const dragActive = ref(false);
const detectionResults = computed(() => scanStore.result);
const highlightedPreviewHtml = ref('');
const showLoginModal = ref(false);
const loginMessage = ref(t('scan.loginPrompt.default'));
const activeResultTab = ref('scan');
const resultView = ref('scan');
const expandedSentenceIds = ref([]);
const paragraphEvidence = shallowReactive(new Map());
const sourceParagraphs = computed(() => paragraphLines(scanStore.resultInputText));
const sourceOffsets = computed(() => codePointToUtf16Offsets(scanStore.resultInputText));
const resultViewTabs = computed(() => [
  { key: 'scan', label: t('scan.results.detectionTab') },
  { key: 'corpus', label: t('scan.results.corpusTab') },
]);
const selectResultView = (key) => {
  resultView.value = key;
  editorMode.value = 'preview';
  activeSentenceId.value = '';
};
const onResultTabKeydown = (event, index) => {
  const next = event.key === 'Home' ? 0 : event.key === 'End' ? 1
    : ['ArrowLeft', 'ArrowRight'].includes(event.key) ? 1 - index : -1;
  if (next < 0) return;
  event.preventDefault();
  selectResultView(resultViewTabs.value[next].key);
  event.currentTarget.parentElement.querySelectorAll('[role="tab"]')[next]?.focus();
};
const newMenuOpen = ref(false);
const activePanel = ref('home');
const activeHistoryId = ref('');
const historySearchQuery = ref('');
const isHistoryManaging = ref(false);
const selectedHistoryIds = ref([]);
const renamingHistoryId = ref('');
const renameHistoryDraft = ref('');
const isHistoryActionPending = ref(false);
const activeSentenceId = ref('');
const activeCorpusMatch = ref(null);
const isResultDetailOpen = ref(false);
let evidenceTrigger = null;
const isWorkbenchPanel = computed(() => activePanel.value === 'home' || activePanel.value === 'document');
const headerVariant = computed(() => (activePanel.value === 'document' ? 'scan' : activePanel.value));
const quotaInfo = ref({ actor_type: '', limit: 0, used_today: 0, remaining: 0 });
const isQuotaLoading = ref(false);
const isQuotaReady = ref(false);
const reducedMotion = usePreferredReducedMotion();
const homeQuotaValues = ref(null);
let quotaAnimationVersion = 0;
watch([quotaInfo, isQuotaReady, activePanel, reducedMotion], ([quota, ready, panel, motion]) => {
  const version = ++quotaAnimationVersion;
  if (!ready) {
    homeQuotaValues.value = null;
    return;
  }
  if (panel !== 'home') return;
  const target = [quota.remaining, quota.used_today];
  if (!homeQuotaValues.value || motion === 'reduce' || !target.every(Number.isFinite)) {
    homeQuotaValues.value = target;
    return;
  }
  if (target.every((value, index) => value === homeQuotaValues.value[index])) return;
  void executeTransition(homeQuotaValues, homeQuotaValues.value, target, {
    duration: 320,
    transition: [0.22, 1, 0.36, 1],
    abort: () => version !== quotaAnimationVersion,
  });
});
const showIntegrationHub = false;

const allowedPanelSet = new Set(['home', 'document', 'profile', 'qa']);
const allowedFunctionKeys = new Set(['scan']);
let lastComingSoonAt = 0;
let historySearchTimer = null;
let historySelectionSequence = 0;
let activeHistoryLoad = null;

const triggerComingSoon = (label) => {
  const now = Date.now();
  if (now - lastComingSoonAt < 1200) return;
  lastComingSoonAt = now;
  showComingSoon(label);
};

const editorModes = computed(() => [
  { key: 'edit', label: t('scan.editor.modes.edit') },
  { key: 'preview', label: t('scan.editor.modes.preview') },
]);

const functionOptions = computed(() => [
  {
    key: 'scan',
    label: t('scan.functions.scan'),
    icon: ShieldCheckIcon,
    activeClass: 'border-transparent bg-slate-900 text-white shadow-sm',
  },
  {
    key: 'polish',
    label: t('scan.functions.polish'),
    icon: PencilSquareIcon,
    activeClass: 'border-transparent bg-primary-600 text-white shadow-sm',
  },
  {
    key: 'translate',
    label: t('scan.functions.translate'),
    icon: LanguageIcon,
    activeClass: 'border-transparent bg-sky-600 text-white shadow-sm',
  },
  {
    key: 'citation',
    label: t('scan.functions.citation'),
    icon: DocumentMagnifyingGlassIcon,
    activeClass: 'border-transparent bg-emerald-600 text-white shadow-sm',
  },
]);

const panelOptions = ['home', 'document', 'profile', 'qa'];

const motivationalQuotes = computed(() => t('scan.quotes'));

const buildOnboardingSteps = () => [
  {
    key: 'upload',
    label: t('scan.onboarding.upload.label'),
    description: t('scan.onboarding.upload.description'),
    status: 'current',
  },
  {
    key: 'scan',
    label: t('scan.onboarding.scan.label'),
    description: t('scan.onboarding.scan.description'),
    status: 'upcoming',
  },
  {
    key: 'review',
    label: t('scan.onboarding.review.label'),
    description: t('scan.onboarding.review.description'),
    status: 'upcoming',
  },
  {
    key: 'export',
    label: t('scan.onboarding.export.label'),
    description: t('scan.onboarding.export.description'),
    status: 'upcoming',
  },
];

const userDisplayName = computed(() => {
  const profile = authStore.user?.profile;
  if (profile?.firstName || profile?.surname) {
    return (
      `${profile.firstName || ''} ${profile.surname || ''}`.trim() ||
      profile.firstName ||
      profile.surname ||
      t('scan.user.guest')
    );
  }
  if (authStore.user?.name) return authStore.user.name;
  if (authStore.user?.username) return authStore.user.username;
  if (authStore.user?.email) return authStore.user.email.split('@')[0];
  return t('scan.user.guest');
});

const normalizeReportId = (value) => {
  const parsed = Number(value);
  if (!Number.isSafeInteger(parsed) || parsed <= 0) return null;
  return parsed;
};

const triggerBlobDownload = (blob, filename = 'repreguard-report.pdf') => {
  if (typeof window === 'undefined') return;
  const objectUrl = window.URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = objectUrl;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => window.URL.revokeObjectURL(objectUrl), 0);
};

const buildReportPayload = ({
  reportType,
  historyId,
}) => {
  const normalizedHistoryId = normalizeReportId(historyId);
  if (!normalizedHistoryId) return null;

  return {
    reportType,
    locale: locale.value,
    historyId: normalizedHistoryId,
    includeEvidence: true,
    timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC',
  };
};

const showExportLockedToast = () => {
  showToast({
    title: t('scan.results.exportLoginTitle'),
    message: t('scan.results.exportLoginMessage'),
  });
};

const showScanFailureToast = (error) => {
  showToast({
    title: t('scan.editor.scanErrorTitle'),
    message: error?.message || t('scan.editor.scanErrorMessage'),
  });
};

const showUploadFailureToast = (error) => {
  showToast({
    title: t('scan.editor.uploadErrorTitle'),
    message: scanStore.uploadError || error?.message || t('errors.fileParseError'),
  });
};

const userPlanTag = computed(() => {
  const plan = authStore.user?.plan || 'personal-free';
  if (plan.includes('team')) return t('scan.planTags.team');
  if (plan.includes('edu')) return t('scan.planTags.edu');
  if (plan.includes('pro')) return t('scan.planTags.pro');
  return t('scan.planTags.free');
});

const dashboardHomeCopy = computed(() => t('scan.dashboard'));

const pickRandomQuote = () => {
  if (!motivationalQuotes.value.length) {
    activeQuote.value = '';
    return;
  }
  const index = Math.floor(Math.random() * motivationalQuotes.value.length);
  activeQuote.value = motivationalQuotes.value[index];
};

const resetOnboardingSteps = () => {
  onboardingSteps.value = buildOnboardingSteps();
};

const completeOnboarding = () => {
  showOnboarding.value = false;
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(onboardingStorageKey, 'done');
  }
};

const dismissOnboarding = () => {
  completeOnboarding();
};

const markOnboardingStep = (key) => {
  if (!showOnboarding.value) return;
  const nextSteps = onboardingSteps.value.map((step) => ({ ...step }));
  const target = nextSteps.find((step) => step.key === key);
  if (!target) return;
  target.status = 'done';
  const remaining = nextSteps.find((step) => step.status !== 'done');
  nextSteps.forEach((step) => {
    if (step.status !== 'done') {
      step.status = remaining && step.key === remaining.key ? 'current' : 'upcoming';
    }
  });
  onboardingSteps.value = nextSteps;
  if (!remaining) {
    completeOnboarding();
  }
};

const maybeShowOnboarding = () => {
  if (!authStore.isAuthenticated) return;
  if (typeof window === 'undefined') return;
  const cached = window.localStorage.getItem(onboardingStorageKey);
  if (cached === 'done') return;
  showOnboarding.value = true;
  resetOnboardingSteps();
};

const featureCards = computed(() => [
  {
    key: 'advanced',
    title: t('scan.featureCards.advanced.title'),
    subtitle: t('scan.featureCards.advanced.subtitle'),
    icon: SparklesIcon,
    iconClass: 'bg-gradient-to-br from-amber-100 via-violet-100 to-sky-100 text-amber-600',
    tooltip: t('scan.featureCards.advanced.tooltip'),
    tag: t('scan.featureCards.vocabulary.tag'),
    tagClass: 'bg-slate-100 text-slate-600',
    modalTitle: t('scan.featureCards.advanced.modalTitle'),
    modalSubtitle: t('scan.featureCards.advanced.modalSubtitle'),
    buttonLabel: t('scan.featureCards.advanced.buttonLabel'),
    buttonVariant: 'upgrade',
    disabled: true,
  },
  {
    key: 'xl',
    title: t('scan.featureCards.xl.title'),
    subtitle: t('scan.featureCards.xl.subtitle'),
    icon: Squares2X2Icon,
    iconClass: 'bg-slate-900 text-white',
    tooltip: t('scan.featureCards.xl.tooltip'),
    tag: t('scan.featureCards.vocabulary.tag'),
    tagClass: 'bg-slate-100 text-slate-600',
    modalTitle: t('scan.featureCards.xl.modalTitle'),
    modalSubtitle: t('scan.featureCards.xl.modalSubtitle'),
    buttonLabel: t('scan.featureCards.xl.buttonLabel'),
    buttonVariant: 'upgrade',
    disabled: true,
  },
  {
    key: 'vocabulary',
    title: t('scan.featureCards.vocabulary.title'),
    subtitle: t('scan.featureCards.vocabulary.subtitle'),
    icon: BookOpenIcon,
    iconClass: 'bg-emerald-100 text-emerald-600',
    tooltip: t('scan.featureCards.vocabulary.tooltip'),
    tag: t('scan.featureCards.vocabulary.tag'),
    tagClass: 'bg-slate-100 text-slate-600',
    modalTitle: t('scan.featureCards.vocabulary.modalTitle'),
    modalSubtitle: t('scan.featureCards.vocabulary.modalSubtitle'),
    buttonLabel: t('scan.featureCards.vocabulary.buttonLabel'),
    buttonVariant: 'upgrade',
    disabled: true,
  },
  {
    key: 'citation',
    title: t('scan.featureCards.citation.title'),
    subtitle: t('scan.featureCards.citation.subtitle'),
    icon: BookmarkSquareIcon,
    iconClass: 'bg-indigo-100 text-indigo-600',
    tooltip: t('scan.featureCards.citation.tooltip'),
    tag: t('scan.featureCards.vocabulary.tag'),
    tagClass: 'bg-slate-100 text-slate-600',
    modalTitle: t('scan.featureCards.citation.modalTitle'),
    modalSubtitle: t('scan.featureCards.citation.modalSubtitle'),
    buttonLabel: t('scan.featureCards.citation.buttonLabel'),
    buttonVariant: 'upgrade',
    disabled: true,
  },
  {
    key: 'plagiarism',
    title: t('scan.featureCards.plagiarism.title'),
    subtitle: t('scan.featureCards.plagiarism.subtitle'),
    icon: MagnifyingGlassCircleIcon,
    iconClass: 'bg-rose-100 text-rose-600',
    tooltip: t('scan.featureCards.plagiarism.tooltip'),
    tag: t('scan.featureCards.vocabulary.tag'),
    tagClass: 'bg-slate-100 text-slate-600',
    modalTitle: t('scan.featureCards.plagiarism.modalTitle'),
    modalSubtitle: t('scan.featureCards.plagiarism.modalSubtitle'),
    buttonLabel: t('scan.featureCards.plagiarism.buttonLabel'),
    buttonVariant: 'upgrade',
    disabled: true,
  },
]);

const ChromeGlyph = markRaw(() =>
  h('svg', { viewBox: '0 0 24 24', class: 'h-5 w-5' }, [
    h('circle', { cx: '12', cy: '12', r: '10', fill: '#E8EAED' }),
    h('path', { d: 'M12 12L21 12A9 9 0 0012 3', fill: '#EA4335' }),
    h('path', { d: 'M12 12L7.5 20.79A9 9 0 0021 12', fill: '#34A853' }),
    h('path', { d: 'M12 12L3 12A9 9 0 0011.99 21', fill: '#FBBC04' }),
    h('circle', { cx: '12', cy: '12', r: '4', fill: '#4285F4' }),
  ]),
);

const integrationButtons = computed(() =>
  [
    {
      key: 'multi-upload',
      label: t('scan.integrations.buttons.multiUpload'),
      icon: ArrowUpTrayIcon,
      class: 'bg-slate-900 text-white',
      action: 'multi-upload',
      isAvailable: true,
    },
    {
      key: 'api',
      label: t('scan.integrations.buttons.api'),
      icon: CommandLineIcon,
      class: 'bg-purple-600 text-white',
      action: 'contact',
      isAvailable: false,
    },
    {
      key: 'chrome',
      label: t('scan.integrations.buttons.chrome'),
      icon: ChromeGlyph,
      class: 'border border-slate-200 bg-white text-slate-700',
      action: 'external',
      isAvailable: false,
    },
    {
      key: 'canvas',
      label: t('scan.integrations.buttons.canvas'),
      icon: PaintBrushIcon,
      class: 'bg-orange-500 text-white',
      action: 'contact',
      isAvailable: false,
    },
    {
      key: 'moodle',
      label: t('scan.integrations.buttons.moodle'),
      icon: AcademicCapIcon,
      class: 'bg-amber-500 text-white',
      action: 'contact',
      isAvailable: false,
    },
    {
      key: 'zapier',
      label: t('scan.integrations.buttons.zapier'),
      icon: BoltIcon,
      class: 'bg-orange-400 text-white',
      action: 'external',
      isAvailable: false,
    },
    {
      key: 'docs',
      label: t('scan.integrations.buttons.docs'),
      icon: DocumentTextIcon,
      class: 'bg-blue-500 text-white',
      action: 'external',
      isAvailable: false,
    },
    {
      key: 'classroom',
      label: t('scan.integrations.buttons.classroom'),
      icon: UserGroupIcon,
      class: 'bg-emerald-500 text-white',
      action: 'external',
      isAvailable: false,
    },
  ].map((item) => ({
    ...item,
    status: item.isAvailable ? dashboardHomeCopy.value.integrations.live : dashboardHomeCopy.value.integrations.preview,
  }))
);

const isFeatureModalOpen = computed(() => Boolean(activeFeatureCard.value));

const fontSizeMap = {
  small: '2',
  base: '3',
  lg: '4',
  xl: '5',
  '2xl': '6',
};

const fontSizeOptions = computed(() => [
  { value: 'small', label: t('scan.toolbar.fontSizes.small') },
  { value: 'base', label: t('scan.toolbar.fontSizes.base') },
  { value: 'lg', label: t('scan.toolbar.fontSizes.lg') },
  { value: 'xl', label: t('scan.toolbar.fontSizes.xl') },
  { value: '2xl', label: t('scan.toolbar.fontSizes.2xl') },
]);

const clampPercent = (value) => Math.max(0, Math.min(100, Math.round(Number(value) || 0)));
const collapseSummaryForDisplay = (summary) => {
  const ai = clampPercent(summary?.ai);
  const human = clampPercent(summary?.human);
  if (summary && ai === 0 && human === 0) {
    return { ai: 0, human: 0 };
  }
  return {
    ai,
    human,
  };
};

const editorText = computed(() => scanStore.editorHtml ? extractTextFromHtml(scanStore.editorHtml) : scanStore.inputText);
const characterUsage = computed(() =>
  t('scan.editor.wordCount', { current: countCharacters(editorText.value), limit: scanStore.characterLimit })
);

const characterCount = computed(() => countCharacters(editorText.value));
const isOverCharacterLimit = computed(() => characterCount.value > scanStore.characterLimit);
const overflowCharacterCount = computed(() => Math.max(characterCount.value - scanStore.characterLimit, 0));
const detectableCharacterCount = computed(() => countVisibleCharacters(editorText.value));
const preflightStatus = computed(() => lengthPreflight.status.value);
const canStartScan = computed(() => lengthPreflight.ready.value && !isOverCharacterLimit.value);
const scanReadinessCounter = computed(() =>
  isOverCharacterLimit.value
    ? `${characterCount.value} / ${scanStore.characterLimit}`
    : t('scan.editor.visibleCharacterCount', { count: detectableCharacterCount.value })
);
const scanReadinessMessage = computed(() => {
  if (isOverCharacterLimit.value) {
    return t('scan.editor.tooLongHint', {
      limit: scanStore.characterLimit,
      overflow: overflowCharacterCount.value,
    });
  }
  if (canStartScan.value) {
    return t('scan.editor.minDetectHint');
  }
  if (preflightStatus.value === 'empty') return t('scan.editor.preflightEmpty');
  if (isRecoveringGuestPreflight.value || preflightStatus.value === 'waiting' || preflightStatus.value === 'checking') return t('scan.editor.preflightChecking');
  if (preflightStatus.value === 'error' && canRecoverGuestPreflight.value) return t('scan.editor.preflightSessionExpired');
  if (preflightStatus.value === 'error') return t('scan.editor.preflightError');
  return formatShortTextMessage(lengthPreflight.estimate.value, t);
});
const resultHasMergedBlocks = computed(() =>
  Boolean(scanStore.result?.sentences?.some((item) => String(item.text || '').includes('\n')))
);
const resultDisplaySummary = computed(() => collapseSummaryForDisplay(scanStore.result?.summary));
const corpusMatches = computed(() => {
  const { ai, human } = resultDisplaySummary.value;
  return ai > 0 && human < 100
    ? getCorpusExpressionMatches(scanStore.resultInputText, scanStore.result?.sentences ?? [], scanStore.result?.evidence?.corpusExpressions)
    : [];
});
const activeCorpusGroup = computed(() => corpusMatches.value.find((group) => group.expression === activeCorpusMatch.value?.expression));
const activeCorpusOccurrence = computed(() => activeCorpusGroup.value?.occurrences[activeCorpusMatch.value?.index]);
const resultPreviewHtml = computed(() => resultView.value === 'corpus'
  ? buildCorpusPreviewHtml({
    editorHtml: scanStore.resultInputHtml || '',
    text: scanStore.resultInputText || '',
    matches: corpusMatches.value,
    activeMatch: activeCorpusMatch.value,
  })
  : highlightedPreviewHtml.value);
watch([() => scanStore.result, () => scanStore.currentResultHistoryId], ([result, id], [previousResult, previousId]) => {
  // History synchronization may refresh the same result after detection completes.
  if (result && previousResult && id != null && String(id) === String(previousId)) return;
  cancelResultEnter();
  resultView.value = 'scan';
  expandedSentenceIds.value = [];
  resultPanelCollapsed.value = false;
  resultPanelEntering.value = Boolean(result) && reducedMotion.value !== 'reduce';
  if (!resultPanelEntering.value) return;
  // Two frames render the new result at its closed position before opening.
  resultEnterFrame = requestAnimationFrame(() => {
    resultEnterFrame = requestAnimationFrame(() => {
      resultPanelEntering.value = false;
      resultEnterFrame = 0;
    });
  });
});
watch(
  [() => scanStore.result, () => scanStore.currentResultHistoryId, () => scanStore.resultInputText, editorText, isResultDetailOpen, isScanning],
  () => { activeCorpusMatch.value = null; }
);
const focusPreviewCorpusOccurrence = async (expression, index, moveFocus = false) => {
  const occurrence = corpusMatches.value.find((item) => item.expression === expression)?.occurrences[index];
  if (!occurrence) return;
  selectResultView('corpus');
  activeCorpusMatch.value = { expression, index };
  await nextTick();
  if (activeCorpusOccurrence.value !== occurrence) return;
  const mark = previewContentRef.value?.querySelector('[data-testid="corpus-preview-active-hit"]');
  if (moveFocus) mark?.focus({ preventScroll: true });
  mark?.scrollIntoView?.({ block: 'center', behavior: reducedMotion.value === 'reduce' ? 'auto' : 'smooth' });
};
const clearParagraphEvidence = () => {
  for (const { controller } of paragraphEvidence.values()) controller?.abort();
  paragraphEvidence.clear();
  expandedSentenceIds.value = [];
};

const loadSelectedParagraphEvidence = async (sentence) => {
  const id = sentence.id;
  if (sentence.type === 'metadata' || paragraphEvidence.has(id)) return;
  const detectionId = scanStore.currentResultHistoryId;
  const snapshot = scanStore.resultInputText;
  const paragraphIndex = sentence.startParagraph;
  const source = sourceParagraphs.value[paragraphIndex - 1];
  const unavailable = { status: 'unavailable', reasons: ['source_unavailable'] };
  if (!Number.isSafeInteger(detectionId) || detectionId <= 0 || snapshot !== scanStore.inputText ||
      sentence.isFallback || !Number.isInteger(paragraphIndex) || sentence.endParagraph !== paragraphIndex ||
      id !== `para-${paragraphIndex - 1}` || !source || source.text !== sentence.text || source.text !== sentence.raw) {
    paragraphEvidence.set(id, unavailable);
    return;
  }
  const offsets = sourceOffsets.value;
  const actor = capturePageActorContext();
  const controller = new AbortController();
  const pending = { status: 'loading', reasons: ['loading'], controller };
  paragraphEvidence.set(id, pending);
  const settle = (entry) => {
    if (paragraphEvidence.get(id) !== pending || controller.signal.aborted || !isPageActorContextCurrent(actor) ||
        scanStore.currentResultHistoryId !== detectionId || snapshot !== scanStore.resultInputText || snapshot !== scanStore.inputText) return;
    if (expandedSentenceIds.value.includes(id)) paragraphEvidence.set(id, entry);
    else paragraphEvidence.delete(id);
  };

  try {
    const response = await scanStore.loadParagraphEvidence(detectionId, id, controller.signal);
    const range = response.sourceRange;
    const needsRange = range || response.observations.length || response.status === 'complete' || response.status === 'partial';
    const rangeMatches = range && Number.isInteger(range.start) && Number.isInteger(range.end) &&
      offsets[range.start] === source.start && offsets[range.end] === source.end;
    if (response.detectionId !== detectionId || response.paragraphId !== id || (needsRange && !rangeMatches)) {
      settle(unavailable);
      return;
    }
    const observations = response.observations.map((observation) => {
      const marks = observation.basis.scope === 'spans' && observation.value > 0
        ? (observation.basis.offsets ?? []).filter(({ start, end }) => Number.isInteger(start) && Number.isInteger(end) &&
          start >= 0 && end > start && end <= range.end - range.start).map(({ start, end }) => ({
          start: offsets[range.start + start] - source.start,
          end: offsets[range.start + end] - source.start,
        })) : [];
      const firstMark = marks[0];
      return { ...observation, marks, example: firstMark ? source.text.slice(firstMark.start, firstMark.end) : '' };
    });
    const reasons = response.reasons.filter((reason) => !observations.some((item) => item.reasons.includes(reason)));
    settle({
      status: response.status,
      route: response.route,
      reasons: response.reasons.length ? reasons : response.status === 'failed' ? ['failed'] :
        response.status === 'unavailable' ? ['source_unavailable'] : [],
      observations,
      marks: observations.flatMap((observation) => observation.marks).sort((a, b) => a.start - b.start),
    });
  } catch (error) {
    if (error?.status === 404) settle(unavailable);
    else settle({ status: 'failed', reasons: [error?.status === 408 ? 'timeout' : 'failed'] });
  }
};

const paragraphEvidenceReason = (reason) => {
  const key = `scan.results.paragraphEvidence.reasons.${reason}`;
  const message = t(key);
  if (message !== key) return message;
  const existingKey = `scan.evidence.reasons.${reason}`;
  const existing = t(existingKey);
  return existing === existingKey ? t('scan.results.paragraphEvidence.reasons.failed') : existing;
};

const formatParagraphObservation = ({ metric, value, unit, example }) => {
  const key = `scan.results.paragraphEvidence.${metric}`;
  if (value === null) return t(`${key}.missing`);
  return t(`${key}.${example ? 'withExample' : 'value'}`, { value, unit: t(`scan.results.paragraphEvidence.units.${unit}`), example });
};

const formatParagraphRoute = ({ language, domain }) => t('scan.results.paragraphEvidence.documentContext', {
  language: t(`scan.evidence.route.values.language.${language}`),
  domain: t(`scan.evidence.route.values.domain.${domain}`),
});

const toggleResultSentence = async (sentence) => {
  const id = sentence.id;
  if (expandedSentenceIds.value.includes(id)) {
    expandedSentenceIds.value = expandedSentenceIds.value.filter((item) => item !== id);
    if (paragraphEvidence.get(id)?.status !== 'loading') paragraphEvidence.delete(id);
    return;
  }
  expandedSentenceIds.value = [...expandedSentenceIds.value, id];
  editorMode.value = 'preview';
  setActiveSentence(getSentenceDefaultActiveId(sentence));
  void loadSelectedParagraphEvidence(sentence);
  await nextTick();
  const mark = Array.from(previewContentRef.value?.querySelectorAll('[data-sentence-id]') || [])
    .find((item) => item.getAttribute('data-sentence-id') === getSentenceDefaultActiveId(sentence));
  mark?.scrollIntoView?.({ block: 'center', behavior: reducedMotion.value === 'reduce' ? 'auto' : 'smooth' });
};
const normalizeModelVersionLabel = (modelName) => {
  const normalized = String(modelName || '').trim();
  if (!normalized) return '';
  const version = normalized.match(/v\d+(?:\.\d+)?/i)?.[0];
  return version ? t('scan.results.summary.modelBadge', { version }) : normalized;
};
const modelVersionLabel = computed(() =>
  normalizeModelVersionLabel(scanStore.result?.modelName || scanStore.result?.model_name) || t('scan.results.summary.badge')
);
const mergedDetectionNotice = computed(() => t('scan.results.mergeNotice'));

const formatQuotaValue = (value) => {
  const numeric = Number(value ?? 0);
  return Number.isFinite(numeric) ? numeric.toLocaleString() : '--';
};

const quotaLimitDisplay = computed(() => formatQuotaValue(quotaInfo.value.limit));
const quotaRemainingDisplay = computed(() => formatQuotaValue(quotaInfo.value.remaining));
const quotaRemainingValue = computed(() => Number(quotaInfo.value.remaining || 0));

const quotaPercentage = computed(() => {
  const limit = Number(quotaInfo.value.limit || 0);
  const remaining = Number(quotaInfo.value.remaining || 0);
  if (limit <= 0) return 0;
  return Math.min(100, Math.max(0, (remaining / limit) * 100));
});

const resolveHistoryTitle = (record) => {
  return scanStore.resolveHistoryRecordTitle(record, t('scan.history.recordFallback'));
};

const homeStatCards = computed(() => [
  {
    label: dashboardHomeCopy.value.stats.remaining,
    value: isQuotaReady.value ? formatQuotaValue(Math.round(homeQuotaValues.value?.[0] ?? quotaInfo.value.remaining)) : '--',
    description: isQuotaReady.value ? '' : t(isQuotaLoading.value ? 'scan.results.loading' : 'scan.results.error'),
  },
  {
    label: dashboardHomeCopy.value.stats.used,
    value: isQuotaReady.value ? formatQuotaValue(Math.round(homeQuotaValues.value?.[1] ?? quotaInfo.value.used_today)) : '--',
  },
  {
    label: dashboardHomeCopy.value.stats.records,
    value: scanStore.isHistoryLoading || scanStore.historyLoadFailed ? '--' : t('scan.dashboard.stats.recordsValue', { count: historyRecords.value.length.toLocaleString() }),
  },
]);

const homeActivityItems = computed(() => {
  return historyRecords.value.slice(0, 5).map((record) => {
    const aiScore = Math.round(Number(record?.analysis?.summary?.ai || 0));
    const needsReview = aiScore >= 60;
    return {
      recordId: record.id,
      title: resolveHistoryTitle(record),
      summary: formatHistorySummary(record),
      meta: formatHistoryTimestamp(record.createdAt) || dashboardHomeCopy.value.stats.recordsDescription,
      badge: needsReview
        ? dashboardHomeCopy.value.activity.reviewBadge
        : dashboardHomeCopy.value.activity.savedBadge,
      badgeClass: needsReview
        ? 'bg-primary-50 text-primary-700'
        : 'bg-slate-100 text-slate-600',
    };
  });
});

const homeActionItems = computed(() => dashboardHomeCopy.value.actions);

const activateGuestScanSession = (guestToken = '') =>
  scanStore.activateGuestSession(getGuestSessionId(guestToken));

const getAuthenticatedActorUserId = () =>
  String(authStore.user?.id ?? authStore.user?.userId ?? authStore.user?.user_id ?? '').trim();

const capturePageActorContext = () => {
  const authenticated = Boolean(authStore.isAuthenticated);
  return {
    generation: scanStore.sessionGeneration,
    authenticated,
    userId: authenticated ? getAuthenticatedActorUserId() : '',
  };
};

const isPageActorContextCurrent = (context) => {
  const current = capturePageActorContext();
  return (
    context.generation === current.generation &&
    context.authenticated === current.authenticated &&
    context.userId === current.userId
  );
};

const failedGuestPreflight = ref(null);
const isRecoveringGuestPreflight = ref(false);
let guestPreflightRecovery = null;
let preflightPageDisposed = false;
const canRecoverGuestPreflight = computed(() => Boolean(
  failedGuestPreflight.value && isPageActorContextCurrent(failedGuestPreflight.value.context)
));

const ensureActiveGuestToken = async () => {
  if (guestPreflightRecovery) await guestPreflightRecovery;
  if (authStore.isAuthenticated) return '';
  const guestToken = await ensureGuestToken();
  if (!authStore.isAuthenticated) {
    activateGuestScanSession(guestToken);
  }
  return guestToken;
};

const lengthPreflight = useDetectionPreflight({
  text: editorText,
  actorKey: computed(() => JSON.stringify(capturePageActorContext())),
  enabled: computed(() => editorMode.value === 'edit'),
  limit: scanStore.characterLimit,
  request: async (text, signal) => {
    // A revoked token may still be locally unexpired. Wait for explicit recovery,
    // rather than creating guest sessions repeatedly while the user types.
    if (canRecoverGuestPreflight.value && !guestPreflightRecovery) {
      const storedToken = getStoredGuestToken();
      if (!storedToken || storedToken === failedGuestPreflight.value.token) throw new Error('Guest session expired');
    }
    const context = capturePageActorContext();
    const guestToken = await ensureActiveGuestToken();
    if (signal.aborted || !isPageActorContextCurrent(context)) throw new DOMException('Cancelled', 'AbortError');
    if (!context.authenticated && !guestToken) throw new Error('Guest session token is required');
    try {
      const response = await preflightText(text, context.authenticated ? '' : guestToken, signal);
      if (!signal.aborted && isPageActorContextCurrent(context)) failedGuestPreflight.value = null;
      return response;
    } catch (error) {
      if (error?.status === 401 && !context.authenticated && !signal.aborted &&
          isPageActorContextCurrent(context) && getStoredGuestToken() === guestToken) {
        failedGuestPreflight.value = { context, token: guestToken };
      }
      throw error;
    }
  },
});
const retryLengthPreflight = async () => {
  if (isRecoveringGuestPreflight.value || preflightPageDisposed) return;
  const failed = failedGuestPreflight.value;
  const storedToken = getStoredGuestToken();
  if (!canRecoverGuestPreflight.value || (storedToken && storedToken !== failed.token)) {
    return lengthPreflight.retry();
  }
  isRecoveringGuestPreflight.value = true;
  let recovered = false;
  guestPreflightRecovery = (async () => {
    if (storedToken && !clearGuestToken(failed.token)) return;
    const freshToken = await ensureGuestToken();
    if (preflightPageDisposed || !isPageActorContextCurrent(failed.context) ||
        !freshToken || getStoredGuestToken() !== freshToken) return;
    // Keep only the current editor draft, including edits made during renewal.
    // activateGuestSession still clears the old actor's history/results and requests.
    const draft = { text: scanStore.inputText, html: scanStore.editorHtml };
    const fileName = scanStore.lastUploadedFileName;
    const exampleKey = scanStore.selectedExampleKey;
    activateGuestScanSession(freshToken);
    scanStore.setImportedContent(draft);
    scanStore.lastUploadedFileName = fileName;
    scanStore.selectedExampleKey = exampleKey;
    localText.value = draft.text;
    failedGuestPreflight.value = null;
    const recoveredContext = capturePageActorContext();
    await nextTick();
    if (preflightPageDisposed || !isPageActorContextCurrent(recoveredContext)) return;
    // Clearing and restoring the same HTML in one tick can skip the HTML watcher.
    syncEditorFromStore();
    recovered = true;
  })();
  try {
    await guestPreflightRecovery;
  } catch {
    // Leave the draft and recovery action available if credential renewal fails.
  } finally {
    guestPreflightRecovery = null;
    isRecoveringGuestPreflight.value = false;
  }
  if (recovered && !preflightPageDisposed) {
    void refreshQuota({ retryOnGuestError: false });
    await lengthPreflight.retry();
  }
};

const clearGuestScanSession = async () => {
  scanStore.clearScanSessionData();
  await resetEditor();
};

const refreshQuota = async ({ retryOnGuestError = true } = {}) => {
  if (typeof window === 'undefined') return;
  isQuotaLoading.value = true;
  let requestContext = capturePageActorContext();
  let requestGuestToken = '';
  try {
    requestGuestToken = await ensureActiveGuestToken();
    requestContext = capturePageActorContext();
    const response = await fetchQuota();
    if (!isPageActorContextCurrent(requestContext)) return;
    const limit = Number(response?.limit ?? 0);
    const remaining = Number(response?.remaining ?? 0);
    quotaInfo.value = {
      actor_type: response?.actorType ?? response?.actor_type ?? '',
      limit,
      used_today: Number(response?.usedToday ?? response?.used_today ?? 0),
      remaining,
    };
    isQuotaReady.value = true;
    
    if (Number.isFinite(remaining) && remaining >= 0) {
      const currentTotal = authStore.creditUsage.total;
      
      if (currentTotal === 0) {
        const initialTotal = Math.max(limit, remaining);
        authStore.setCredits({ total: initialTotal, remaining });
      } else {
        authStore.setCredits({ remaining, onlyRemaining: true });
      }
    }
  } catch (error) {
    if (!isPageActorContextCurrent(requestContext)) return;
    const errorCode = extractApiErrorCode(error);
    if (
      error?.status === 401 &&
      !authStore.isAuthenticated &&
      retryOnGuestError &&
      errorCode === 'GUEST_TOKEN_REQUIRED'
    ) {
      const clearedCurrentToken = clearGuestToken(requestGuestToken);
      if (clearedCurrentToken) {
        await clearGuestScanSession();
      }
      await refreshQuota({ retryOnGuestError: false });
      return;
    }
    isQuotaReady.value = false;
  } finally {
    if (isPageActorContextCurrent(requestContext)) {
      isQuotaLoading.value = false;
    }
  }
};

const showQuotaNoticeOnce = () => {
  if (typeof window === 'undefined') return;
  const now = new Date();
  const dayKey = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}`;
  const storageKey = `quota_notice_shown_${dayKey}`;
  if (window.localStorage.getItem(storageKey)) return;
  window.localStorage.setItem(storageKey, 'true');
  showToast({
    title: t('header.quotaNotice.title'),
    message: `${t('header.quotaNotice.guest')}\n${t('header.quotaNotice.user')}`,
  });
};

const showQuotaUpsellOnce = () => {
  if (typeof window === 'undefined') return;
  if (authStore.isAuthenticated) return;
  const now = new Date();
  const dayKey = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}`;
  const storageKey = `quota_upsell_shown_${dayKey}`;
  if (window.localStorage.getItem(storageKey)) return;
  window.localStorage.setItem(storageKey, 'true');
  loginMessage.value = t('scan.loginPrompt.upsell');
  showLoginModal.value = true;
};

const promptGuestQuotaUpgrade = ({ exhausted = false } = {}) => {
  if (authStore.isAuthenticated) return;

  loginMessage.value = exhausted
    ? t('scan.loginPrompt.quotaExhausted', {
      required: scanStore.inputText.length,
      remaining: Math.max(0, quotaRemainingValue.value || 0),
    })
    : t('scan.loginPrompt.quotaShortfall', {
      required: scanStore.inputText.length,
      remaining: Math.max(0, quotaRemainingValue.value || 0),
    });
  showLoginModal.value = true;
};

const isComingSoonPanel = (panel) => !allowedPanelSet.has(panel);
const isComingSoonFunction = (key) => !allowedFunctionKeys.has(key);

const functionLabelMap = computed(() =>
  functionOptions.value.reduce((acc, option) => {
    acc[option.key] = option.label;
    return acc;
  }, {})
);

const selectedFunctionSummary = computed(() => {
  if (!scanStore.selectedFunctions.length) {
    return t('scan.functions.scan');
  }
  return scanStore.selectedFunctions.map((key) => functionLabelMap.value[key] || key).join(t('scan.separator'));
});

const loginPromptLoginTo = computed(() => ({
  name: 'login',
  query: { redirect: route.fullPath },
}));

const loginPromptRegisterTo = computed(() => ({
  name: 'register',
  query: { redirect: route.fullPath },
}));

const hasResults = computed(() => Boolean(detectionResults.value));
const resultTextMismatch = computed(() => hasResults.value && (
  hasTextMismatch(editorText.value, scanStore.resultInputHtml
    ? extractTextFromHtml(scanStore.resultInputHtml)
    : scanStore.resultInputText) ||
  hasTextContentMismatch(editorText.value, scanStore.resultInputText)
));

const buildPreviewHtmlForAnalysis = ({ analysis, editorHtml = '', inputText = '' } = {}) => {
  if (!analysis) return '';
  return buildHighlightedPreviewHtml({
    editorHtml,
    fallbackText: inputText,
    sentences: analysis.sentences || [],
    fallbackHighlightedHtml: analysis.highlightedHtml || analysis.highlighted_html || '',
  });
};

const syncHighlightedPreviewHtml = (analysis = detectionResults.value, editorHtml = scanStore.editorHtml || '') => {
  highlightedPreviewHtml.value = buildPreviewHtmlForAnalysis({
    analysis,
    editorHtml,
    inputText: scanStore.resultInputText || '',
  });
};

const availableResultTabs = computed(() => {
  const tabs = [{ key: 'scan', label: t('scan.functions.scan') }];
  if (scanStore.result?.polish) {
    tabs.push({ key: 'polish', label: t('scan.results.polish') });
  }
  if (scanStore.result?.translation) {
    tabs.push({ key: 'translate', label: t('scan.results.translation') });
  }
  if (scanStore.result?.citations?.length) {
    tabs.push({ key: 'citation', label: t('scan.results.citation') });
  }
  return tabs;
});

const historyRecords = computed(() => scanStore.historyRecords);

const isTooShortSentence = (sentence) => sentence?.type === 'too_short';
const highlightBorderClass = (sentence) =>
  getProbabilityCardClasses(clampProbability(sentence?.probability), sentence?.type);
const sentenceDisplayLabels = computed(() => buildSentenceDisplayLabels(scanStore.result?.sentences || [], t));
const formatSentenceProbabilityLabel = (sentence) =>
  isTooShortSentence(sentence)
    ? t('scan.results.tooShort')
    : t('scan.results.probability', { value: Math.round((sentence?.probability || 0) * 100) });
const setActiveSentence = (sentenceId = '') => {
  activeSentenceId.value = sentenceId || '';
};
const clearActiveSentence = () => {
  activeSentenceId.value = '';
};
const getSentenceBlockId = (sentence) => String(sentence?.id || '');
const getSentenceDefaultActiveId = (sentence) => {
  const startParagraph = Number(sentence?.startParagraph ?? sentence?.start_paragraph);
  const paragraphIndex = Number.isFinite(startParagraph) && startParagraph > 0 ? startParagraph : 1;
  return buildSentenceParagraphLinkId(sentence, paragraphIndex);
};
const isSentenceResultActive = (sentence) => {
  const blockId = getSentenceBlockId(sentence);
  const activeId = String(activeSentenceId.value || '');
  return Boolean(blockId) && (activeId === blockId || activeId.startsWith(`${blockId}:p-`));
};
const setActiveSentenceFromResultParagraph = (event, sentence) => {
  const target = event?.target;
  const targetElement = target?.nodeType === 3 ? target.parentElement : target;
  const paragraphNode = targetElement?.closest?.('[data-sentence-id]');
  const paragraphId = paragraphNode?.getAttribute?.('data-sentence-id');
  if (paragraphId) {
    setActiveSentence(paragraphId);
  }
};

const syncPreviewHoverState = async () => {
  const containers = [previewContentRef.value].filter(Boolean);
  containers.forEach((container) => {
    const nodes = Array.from(container.querySelectorAll('[data-sentence-id]'));
    nodes.forEach((node) => {
      const nodeSentenceId = node.getAttribute('data-sentence-id');
      node.classList.toggle(
        'is-linked-active',
        Boolean(activeSentenceId.value) && nodeSentenceId === activeSentenceId.value
      );
    });
  });
};

const parsePanel = (value) => {
  if (typeof value !== 'string') return 'home';
  if (value === 'history') return 'document';
  return panelOptions.includes(value) ? value : 'home';
};

const syncPanelToRoute = (panel) => {
  const query = { ...route.query };
  if (panel === 'home') {
    if (!('panel' in query)) {
      return;
    }
    delete query.panel;
  } else {
    if (query.panel === panel) {
      return;
    }
    query.panel = panel;
  }
  router.replace({ name: 'dashboard', query });
};

const setActivePanel = (panel) => {
  const next = parsePanel(panel);
  if (isComingSoonPanel(next)) {
    triggerComingSoon(next === 'qa' ? t('scan.nav.qa') : t('scan.nav.pricing'));
    return;
  }
  if (activePanel.value === next) return;
  if (next !== 'document') historySelectionSequence += 1;
  activePanel.value = next;
};

const isPanelActive = (panel) => activePanel.value === panel;

const clearCurrentHistorySelection = () => {
  historySelectionSequence += 1;
  activeHistoryLoad = null;
  activeHistoryId.value = '';
  isResultDetailOpen.value = false;
  if ('detail' in route.query) {
    syncDetailRoute('');
  }
};

const clearHistorySelection = () => {
  selectedHistoryIds.value = [];
};

const isHistorySelected = (id) => selectedHistoryIds.value.some((item) => String(item) === String(id));

const toggleHistorySelection = (id) => {
  const normalizedId = String(id);
  if (!normalizedId) return;
  if (isHistorySelected(normalizedId)) {
    selectedHistoryIds.value = selectedHistoryIds.value.filter((item) => String(item) !== normalizedId);
  } else {
    selectedHistoryIds.value = [...selectedHistoryIds.value, id];
  }
};

const toggleHistoryManageMode = () => {
  isHistoryManaging.value = !isHistoryManaging.value;
  clearHistorySelection();
  cancelRenameHistory();
};

const clearHistorySearch = () => {
  historySearchQuery.value = '';
};

const runHistoryAction = async (action) => {
  if (isHistoryActionPending.value) return null;
  const context = capturePageActorContext();
  isHistoryActionPending.value = true;
  try {
    return await action();
  } catch (error) {
    if (!isPageActorContextCurrent(context)) return null;
    showToast({
      title: t('scan.history.actionErrorTitle'),
      message: error?.message || t('scan.history.actionErrorMessage'),
    });
    return null;
  } finally {
    if (isPageActorContextCurrent(context)) {
      isHistoryActionPending.value = false;
    }
  }
};

const startRenameHistory = (record) => {
  renamingHistoryId.value = record?.id || '';
  renameHistoryDraft.value = resolveHistoryTitle(record);
};

const cancelRenameHistory = () => {
  renamingHistoryId.value = '';
  renameHistoryDraft.value = '';
};

const confirmRenameHistory = async () => {
  const id = renamingHistoryId.value;
  const title = renameHistoryDraft.value.trim();
  if (!id || !title) return;
  await runHistoryAction(async () => {
    const context = capturePageActorContext();
    const updated = await scanStore.renameHistoryRecord(id, title);
    if (!updated || !isPageActorContextCurrent(context)) return;
    cancelRenameHistory();
  });
};

const togglePinnedHistory = async (record) => {
  if (!record?.id) return;
  await runHistoryAction(() => scanStore.togglePinnedHistoryRecord(record.id));
};

const deleteSingleHistoryRecord = async (record) => {
  if (!record?.id) return;
  if (typeof window !== 'undefined' && !window.confirm(t('scan.history.deleteConfirm'))) return;
  const deletedActiveRecord = String(record.id) === String(activeHistoryId.value);
  const selectionSequence = historySelectionSequence;
  await runHistoryAction(async () => {
    const context = capturePageActorContext();
    const deleted = await scanStore.deleteHistoryRecord(record.id);
    if (!deleted || !isPageActorContextCurrent(context)) return;
    selectedHistoryIds.value = selectedHistoryIds.value.filter((item) => String(item) !== String(record.id));
    if (deletedActiveRecord && selectionSequence === historySelectionSequence) {
      await resetEditor();
    }
  });
};

const deleteSelectedHistoryRecords = async () => {
  const ids = [...selectedHistoryIds.value];
  if (!ids.length) return;
  if (typeof window !== 'undefined' && !window.confirm(t('scan.history.deleteSelectedConfirm', { value: ids.length }))) return;
  const activeId = activeHistoryId.value;
  const selectionSequence = historySelectionSequence;
  const shouldResetEditor = ids.some((id) => String(id) === String(activeId));
  await runHistoryAction(async () => {
    const context = capturePageActorContext();
    const { failedIds } = await scanStore.batchDeleteHistoryRecords(ids);
    if (!isPageActorContextCurrent(context)) return;
    const failedSet = new Set(failedIds.map((id) => String(id)));
    selectedHistoryIds.value = ids.filter((id) => failedSet.has(String(id)));
    if (shouldResetEditor && !failedSet.has(String(activeId)) && selectionSequence === historySelectionSequence) {
      await resetEditor();
    }
  });
};

const clearAllHistoryRecords = async () => {
  if (!historyRecords.value.length) return;
  if (typeof window !== 'undefined' && !window.confirm(t('scan.history.clearAllConfirm'))) return;
  const selectionSequence = historySelectionSequence;
  const clearedIds = new Set(historyRecords.value.map((record) => String(record.id)));
  await runHistoryAction(async () => {
    const context = capturePageActorContext();
    await scanStore.clearAllHistoryRecords();
    if (!isPageActorContextCurrent(context)) return;
    clearHistorySelection();
    if (selectionSequence === historySelectionSequence || (
      activeHistoryLoad
      && clearedIds.has(String(activeHistoryLoad.id))
      && scanStore.editorHtml === activeHistoryLoad.editorHtml
      && !scanStore.currentResultHistoryId
      && !isScanning.value
    )) await resetEditor();
  });
};

const searchHistoryRecords = async () => {
  const context = capturePageActorContext();
  await scanStore.searchHistoryRecords({ q: historySearchQuery.value });
  if (!isPageActorContextCurrent(context)) return;
  selectedHistoryIds.value = selectedHistoryIds.value.filter((id) =>
    historyRecords.value.some((record) => String(record.id) === String(id))
  );
};

const retryHistoryLoad = async () => {
  await refreshQuota();
  await searchHistoryRecords();
};

const loadHistoryRecord = async (id) => {
  if (id === null || id === undefined || id === '') return;
  const sequence = ++historySelectionSequence;
  if (isHistoryManaging.value) {
    toggleHistorySelection(id);
    return;
  }
  if (String(id) !== String(scanStore.currentResultHistoryId)) clearParagraphEvidence();
  let record = historyRecords.value.find((item) => String(item.id) === String(id));
  const context = capturePageActorContext();
  if (!record || !record.analysis) {
    record = await scanStore.fetchHistoryRecordDetail(id);
  }
  if (!record || sequence !== historySelectionSequence || !isPageActorContextCurrent(context)) return;

  activeHistoryId.value = record.id;
  setActivePanel('document');
  scanStore.loadHistoryRecord(record);
  activeHistoryLoad = { id: record.id, editorHtml: scanStore.editorHtml };
  if (record.analysis) {
    syncHighlightedPreviewHtml(record.analysis);
    editorMode.value = 'preview';
  } else {
    highlightedPreviewHtml.value = '';
    editorMode.value = 'edit';
  }
  activeResultTab.value = 'scan';
  await nextTick();
  if (sequence === historySelectionSequence) syncEditorFromStore();
};

const openHistoryRecord = async (id) => {
  await loadHistoryRecord(id);
};

const syncDetailRoute = (detailId = '') => {
  const query = { ...route.query };
  if (detailId) {
    query.panel = 'document';
    query.detail = String(detailId);
    router.push({ name: 'dashboard', query });
    return;
  }
  if (!('detail' in query)) return;
  delete query.detail;
  router.replace({ name: 'dashboard', query });
};

const openResultDetail = (event) => {
  if (!hasResults.value) return;
  evidenceTrigger = event?.currentTarget instanceof HTMLElement ? event.currentTarget : null;
  activeResultTab.value = 'scan';
  isResultDetailOpen.value = true;
  const detailId = scanStore.currentResultHistoryId || activeHistoryId.value || 'current';
  syncDetailRoute(detailId);
};

const restoreEvidenceTriggerFocus = async () => {
  const trigger = evidenceTrigger;
  await nextTick();
  if (isResultDetailOpen.value || !trigger?.isConnected || trigger.closest('[inert]')) return;
  trigger.focus({ preventScroll: true });
  evidenceTrigger = null;
};

const closeResultDetail = () => {
  historySelectionSequence += 1;
  isResultDetailOpen.value = false;
  syncDetailRoute('');
};

const syncResultDetailFromRoute = async (value) => {
  historySelectionSequence += 1;
  const context = capturePageActorContext();
  const detailId = Array.isArray(value) ? value[0] : value;
  if (!detailId) {
    isResultDetailOpen.value = false;
    return;
  }
  setActivePanel('document');
  if (detailId !== 'current' && String(scanStore.currentResultHistoryId || activeHistoryId.value) !== String(detailId)) {
    isResultDetailOpen.value = false;
    await loadHistoryRecord(detailId);
  }
  if (!isPageActorContextCurrent(context) || String(route.query.detail || '') !== String(detailId)) return;
  if (detailId !== 'current' && String(scanStore.currentResultHistoryId || activeHistoryId.value) !== String(detailId)) return;
  isResultDetailOpen.value = hasResults.value;
};

const formatHistoryTimestamp = (value) => {
  if (!value) return '';
  try {
    return new Intl.DateTimeFormat(locale.value, {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(new Date(value));
  } catch (error) {
    return value;
  }
};

const buildHistoryTitle = () => {
  if (scanStore.lastUploadedFileName) {
    return t('scan.history.fileLabel', { name: scanStore.lastUploadedFileName });
  }
  const raw = (scanStore.inputText || '').trim();
  if (!raw) {
    return '';
  }
  return raw.length > 24 ? `${raw.slice(0, 24)}...` : raw;
};

const formatHistorySummary = (record) => {
  if (!record?.analysis?.summary) {
    return t('scan.functions.scan');
  }
  const { ai, human } = collapseSummaryForDisplay(record.analysis.summary);
  return `${t('scan.results.summary.aiLabel')} ${ai}% / ${t('scan.results.summary.humanShort')} ${human}%`;
};

const syncEditorFromStore = () => {
  if (!editorRef.value) return;
  const html = scanStore.editorHtml || '';
  if (editorRef.value.innerHTML !== html) {
    editorRef.value.innerHTML = html;
  }
};

const resetPageSessionState = () => {
  if (historySearchTimer) {
    clearTimeout(historySearchTimer);
    historySearchTimer = null;
  }
  localText.value = '';
  historySearchQuery.value = '';
  isHistoryManaging.value = false;
  selectedHistoryIds.value = [];
  renamingHistoryId.value = '';
  renameHistoryDraft.value = '';
  activeHistoryId.value = '';
  activeHistoryLoad = null;
  isResultDetailOpen.value = false;
  activeSentenceId.value = '';
  highlightedPreviewHtml.value = '';
  editorMode.value = 'edit';
  activeResultTab.value = 'scan';
  isScanning.value = false;
  isHistoryActionPending.value = false;
  isQuotaLoading.value = false;
  quotaInfo.value = { actor_type: '', limit: 0, used_today: 0, remaining: 0 };
  isQuotaReady.value = false;
  homeQuotaValues.value = null;
  quotaAnimationVersion += 1;
  if (!authStore.isAuthenticated) {
    authStore.setCredits({ total: 0, remaining: 0 });
  }
  if ('detail' in route.query) {
    syncDetailRoute('');
  }
  if (editorRef.value) {
    editorRef.value.innerHTML = '';
  }
};

watch(() => scanStore.sessionGeneration, resetPageSessionState, { flush: 'sync' });
watch([
  () => Boolean(scanStore.result), () => scanStore.currentResultHistoryId, () => scanStore.resultInputText,
  () => scanStore.inputText, () => scanStore.sessionGeneration, () => authStore.isAuthenticated, getAuthenticatedActorUserId,
], clearParagraphEvidence, { flush: 'sync' });

onMounted(async () => {
  await scanStore.loadExamples(locale.value);
  if (scanStore.inputText && scanStore.inputText.trim() !== '') {
    localText.value = scanStore.inputText;
  }
  if (scanStore.inputText && !scanStore.editorHtml) {
    scanStore.setText(scanStore.inputText);
  }
  const initialPanel = parsePanel(route.query.panel);
  activePanel.value = initialPanel;
  syncPanelToRoute(initialPanel);
  if (initialPanel === 'home') {
    pickRandomQuote();
  }
  const features = parseFeatures(route.query.features);
  if (features.length) {
    scanStore.setFunctions(features);
  }
  if (scanStore.selectedFunctions.some((key) => isComingSoonFunction(key)) || !scanStore.selectedFunctions.length) {
    scanStore.setFunctions(['scan']);
  }
  await nextTick();
  syncEditorFromStore();
  maybeShowOnboarding();
  await refreshQuota();
  await searchHistoryRecords();
  showQuotaNoticeOnce();
  document.addEventListener('click', onGlobalClick);
  await syncResultDetailFromRoute(route.query.detail);
});

onBeforeUnmount(() => {
  preflightPageDisposed = true;
  clearParagraphEvidence();
  quotaAnimationVersion += 1;
  cancelResultEnter();
  document.removeEventListener('click', onGlobalClick);
  document.removeEventListener('keydown', featureModalKeyHandler);
  if (historySearchTimer) {
    clearTimeout(historySearchTimer);
  }
});

watch(
  // Panel navigation remounts the editor even when the stored HTML is unchanged.
  [editorRef, () => scanStore.editorHtml],
  syncEditorFromStore,
  { flush: 'post' }
);

watch(
  () => scanStore.inputText,
  (value) => {
    if (value && value !== localText.value) {
      localText.value = value;
    }
    if (value && !scanStore.editorHtml) {
      scanStore.setText(value);
    }
  },
  { immediate: true }
);

watch(
  () => locale.value,
  (value) => {
    scanStore.loadExamples(value);
  }
);

watch(
  () => authStore.isAuthenticated,
  () => {
    refreshQuota();
  }
);

watch(availableResultTabs, (tabs) => {
  clearActiveSentence();
  if (!tabs.find((tab) => tab.key === activeResultTab.value)) {
    activeResultTab.value = 'scan';
  }
});

watch(activeResultTab, () => {
  clearActiveSentence();
});

watch(
  () => authStore.isAuthenticated,
  (value) => {
    if (value) {
      maybeShowOnboarding();
    } else {
      showOnboarding.value = false;
    }
  }
);

watch(
  () => route.query.panel,
  (value) => {
    const next = parsePanel(value);
    if (typeof value === 'string' && (value === 'history' || !panelOptions.includes(value))) {
      syncPanelToRoute(next);
      return;
    }
    if (activePanel.value !== next) {
      if (next !== 'document') historySelectionSequence += 1;
      activePanel.value = next;
    }
  },
  { flush: 'sync' }
);

watch(activePanel, async (panel) => {
  syncPanelToRoute(panel);
  clearActiveSentence();
  if (panel === 'document') {
    await scanStore.searchHistoryRecords({ q: historySearchQuery.value });
  }
  if (panel === 'home') {
    pickRandomQuote();
  } else {
    closeFeatureModal();
  }
});

watch(locale, () => {
  pickRandomQuote();
  onboardingSteps.value = onboardingSteps.value.map((step) => ({
    ...step,
    label: t(`scan.onboarding.${step.key}.label`),
    description: t(`scan.onboarding.${step.key}.description`),
  }));
});

watch(historySearchQuery, () => {
  historySelectionSequence += 1;
  if (historySearchTimer) {
    clearTimeout(historySearchTimer);
  }
  const searchGeneration = scanStore.sessionGeneration;
  historySearchTimer = setTimeout(() => {
    historySearchTimer = null;
    if (searchGeneration !== scanStore.sessionGeneration) return;
    searchHistoryRecords();
  }, 250);
});

watch(activeHistoryId, () => {
  clearActiveSentence();
});

watch(
  () => route.query.detail,
  (value) => {
    syncResultDetailFromRoute(value);
  },
  { flush: 'sync' }
);

watch(isFeatureModalOpen, (open) => {
  if (typeof window === 'undefined') return;
  if (open) {
    document.addEventListener('keydown', featureModalKeyHandler);
  } else {
    document.removeEventListener('keydown', featureModalKeyHandler);
  }
});

watch(
  historyRecords,
  (records) => {
    if (!records.length) {
      activeHistoryId.value = '';
      return;
    }

    if (activeHistoryId.value && !records.find((item) => String(item.id) === String(activeHistoryId.value))) {
      activeHistoryId.value = '';
    }
  },
  { deep: true }
);

watch(
  [activeSentenceId, resultPreviewHtml, activePanel, activeHistoryId, editorMode],
  () => {
    syncPreviewHoverState();
  },
  { flush: 'post' }
);

watch(
  () => route.query.features,
  (value) => {
    const features = parseFeatures(value);
    if (features.length) {
      scanStore.setFunctions(features);
    }
  }
);

const parseFeatures = (value) => {
  if (typeof value !== 'string') return [];
  return value
    .split(',')
    .map((item) => item.trim())
    .filter((item) => allowedFunctionKeys.has(item));
};

const formatHighlightedSentence = (sentence) => {
  const classes = getProbabilityTextClasses(clampProbability(sentence.probability), sentence?.type);
  const startParagraph = Number(sentence?.startParagraph ?? sentence?.start_paragraph);
  const firstParagraphIndex = Number.isFinite(startParagraph) && startParagraph > 0 ? startParagraph : 1;
  const blockId = getSentenceBlockId(sentence);
  const lines = String(sentence?.text || '').matchAll(/[^\r\n]+/g);
  return [...lines]
    .filter(([item]) => countVisibleCharacters(item) > 0)
    .map((line, index) => {
      const [item] = line;
      const sentenceId = buildSentenceParagraphLinkId(sentence, firstParagraphIndex + index);
      const blockAttribute = blockId && blockId !== sentenceId ? ` data-sentence-block-id="${escapeHtml(blockId)}"` : '';
      let content = '';
      let cursor = 0;
      // Evidence marks are validated against a single exact source line.
      for (const { start, end } of paragraphEvidence.get(blockId)?.marks ?? []) {
        if (end <= cursor) continue;
        content += escapeHtml(item.slice(cursor, Math.max(start, cursor)));
        content += `<mark data-testid="paragraph-evidence-mark" class="rounded-sm bg-amber-100 text-inherit">${escapeHtml(item.slice(Math.max(start, cursor), end))}</mark>`;
        cursor = end;
      }
      content += escapeHtml(item.slice(cursor));
      return `<p class="font-semibold leading-relaxed ${classes}" data-sentence-id="${escapeHtml(sentenceId)}"${blockAttribute}>${content}</p>`;
    })
    .join('');
};

const openFeatureModal = (card) => {
  if (!card || card.disabled) return;
  activeFeatureCard.value = card;
};

const handleFeatureModalAction = (card) => {
  if (!card) return;
  closeFeatureModal();
  if (card.buttonVariant === 'free') {
    startNewScan();
    return;
  }
  triggerComingSoon(card.title);
};

const closeFeatureModal = () => {
  activeFeatureCard.value = null;
};

const featureModalKeyHandler = (event) => {
  if (event.key === 'Escape') {
    closeFeatureModal();
  }
};

const handleIntegrationAction = (integration) => {
  if (!integration) return;
  if (integration.action === 'multi-upload') {
    triggerComingSoon(integration.label);
    return;
  }
  triggerComingSoon(integration.label);
};

const runHomeAction = (action) => {
  if (action === 'new-scan') {
    startNewScan();
    return;
  }
  if (action === 'document') {
    setActivePanel('document');
    return;
  }
  if (action === 'history') {
    setActivePanel('document');
  }
};

const applyExample = async (key) => {
  clearCurrentHistorySelection();
  scanStore.applyExample(key);
  scanStore.resetResult();
  highlightedPreviewHtml.value = '';
  editorMode.value = 'edit';
  await nextTick();
  syncEditorFromStore();
};

const isFunctionSelected = (key) => scanStore.selectedFunctions.includes(key);

const toggleFunction = (key) => {
  if (isComingSoonFunction(key)) {
    triggerComingSoon(t('scan.functions.' + key));
    return;
  }
  scanStore.toggleFunction(key);
  clearCurrentHistorySelection();
  scanStore.resetResult();
  highlightedPreviewHtml.value = '';
  editorMode.value = 'edit';
};

const onEditorInput = (event) => {
  clearCurrentHistorySelection();
  scanStore.setEditorHtml(event.target.innerHTML);
  if (event.target.innerHTML !== scanStore.editorHtml) {
    event.target.innerHTML = scanStore.editorHtml;
  }
  localText.value = scanStore.inputText;
  scanStore.resetResult();
  highlightedPreviewHtml.value = '';
  editorMode.value = 'edit';
};

const onEditorPaste = (event) => {
  const clipboard = event.clipboardData;
  if (!clipboard) return;
  const html = clipboard.getData('text/html');
  const text = clipboard.getData('text/plain');
  if (!html && !text) return;

  event.preventDefault();
  const safeHtml = sanitizeHtmlForEditor(html || plainTextToHtml(text), text);
  document.execCommand('insertHTML', false, safeHtml);
  if (editorRef.value) {
    clearCurrentHistorySelection();
    scanStore.setEditorHtml(editorRef.value.innerHTML);
    editorRef.value.innerHTML = scanStore.editorHtml;
    localText.value = scanStore.inputText;
    scanStore.resetResult();
    highlightedPreviewHtml.value = '';
    editorMode.value = 'edit';
  }
};

const applyCommand = (command) => {
  if (!editorRef.value) return;
  editorRef.value.focus();
  document.execCommand(command, false, null);
  scanStore.setEditorHtml(editorRef.value.innerHTML);
  scanStore.commitDraftToStorage();
};

const onFontSizeChange = (event) => {
  const value = event?.target?.value ?? event;
  if (!value) return;
  if (!editorRef.value) return;
  editorRef.value.focus();
  document.execCommand('fontSize', false, fontSizeMap[value]);
  fontSizeSelection.value = '';
  scanStore.setEditorHtml(editorRef.value.innerHTML);
  scanStore.commitDraftToStorage();
};

const handleScan = async () => {
  const initialContext = capturePageActorContext();
  const ensuredGuestToken = await ensureActiveGuestToken();
  if (!isPageActorContextCurrent(initialContext)) return;

  if (scanStore.editorHtml && editorText.value !== scanStore.inputText) {
    scanStore.setEditorHtml(scanStore.editorHtml);
    scanStore.resetResult();
    highlightedPreviewHtml.value = '';
  }

  if (!scanStore.selectedFunctions.length) {
    scanStore.setFunctions(['scan']);
  }

  if (!scanStore.inputText.trim()) {
    showToast({ title: '\u63D0\u793A', message: t('scan.loginPrompt.inputFirst') });
    return;
  }

  if (isOverCharacterLimit.value) {
    showToast({
      title: '\u63D0\u793A',
      message: t('scan.editor.tooLongToast', {
        current: characterCount.value,
        limit: scanStore.characterLimit,
      }),
    });
    return;
  }

  if (!canStartScan.value) {
    showToast({
      title: '\u63D0\u793A',
      message: scanReadinessMessage.value,
    });
    return;
  }

  if (!authStore.isAuthenticated && isQuotaReady.value && scanStore.inputText.length > quotaRemainingValue.value) {
    promptGuestQuotaUpgrade();
    return;
  }
  if (!authStore.isAuthenticated && !ensuredGuestToken) return;

  historySelectionSequence += 1;
  activeHistoryLoad = null;
  isScanning.value = true;
  scanStore.resetResult();
  highlightedPreviewHtml.value = '';
  const scanContext = capturePageActorContext();
  const submittedText = scanStore.inputText;
  const submittedHtml = scanStore.editorHtml || plainTextToHtml(submittedText);
  try {
    const analysis = await scanStore.analyzeText(submittedText, {
      functions: scanStore.selectedFunctions,
      html: submittedHtml,
      guestToken: scanContext.authenticated ? '' : ensuredGuestToken,
    });
    if (!analysis || !isPageActorContextCurrent(scanContext)) return;
    syncHighlightedPreviewHtml(analysis, submittedHtml);
    editorMode.value = 'preview';
    activeResultTab.value = 'scan';
    activeHistoryId.value = scanStore.currentResultHistoryId || historyRecords.value[0]?.id || '';
    markOnboardingStep('scan');
    markOnboardingStep('review');
    await refreshQuota({ retryOnGuestError: false });
    showQuotaUpsellOnce();
  } catch (error) {
    if (!isPageActorContextCurrent(scanContext)) return;
    const errorCode = extractApiErrorCode(error);
    if (errorCode === 'TEXT_TOO_SHORT') {
      lengthPreflight.rejectSubmission(submittedText, getShortTextEstimate(error));
      showScanFailureToast(error);
    } else if (errorCode === 'TEXT_TOO_LONG') {
      showToast({
        title: '\u63D0\u793A',
        message:
          error?.message ||
          t('scan.editor.tooLongToast', {
            current: characterCount.value,
            limit: scanStore.characterLimit,
          }),
      });
    } else if (error?.status === 429 && errorCode === 'QUOTA_EXCEEDED') {
      await refreshQuota({ retryOnGuestError: false });
      promptGuestQuotaUpgrade({ exhausted: true });
    } else {
      showScanFailureToast(error);
    }
  } finally {
    if (isPageActorContextCurrent(scanContext)) {
      isScanning.value = false;
      scanStore.commitDraftToStorage();
    }
  }
};

const exportReport = async () => {
  if (isExportingReport.value || !scanStore.result) return;
  if (!authStore.isAuthenticated) {
    showExportLockedToast();
    return;
  }

  const payload = buildReportPayload({
    reportType: 'scan',
    historyId: scanStore.currentResultHistoryId,
  });
  if (!payload) {
    showToast({
      title: t('scan.results.exportErrorTitle'),
      message: t('scan.results.exportRecordUnavailable'),
    });
    return;
  }
  const context = capturePageActorContext();
  isExportingReport.value = true;
  try {
    const response = await requestPdfReport(payload);
    if (!isPageActorContextCurrent(context)) return;
    triggerBlobDownload(response.blob, response.fileName || 'repreguard-report.pdf');
  } catch (error) {
    if (!isPageActorContextCurrent(context)) return;
    const code = extractApiErrorCode(error);
    let messageKey = 'exportErrorMessage';
    if (error?.status === 401 || code === 'UNAUTHORIZED') {
      messageKey = 'exportSessionExpired';
    } else if ([403, 404, 422].includes(error?.status) || ['HISTORY_NOT_FOUND', 'REPORT_SOURCE_INVALID'].includes(code)) {
      messageKey = 'exportRecordUnavailable';
    } else if (error?.status === 408 || error?.name === 'AbortError') {
      messageKey = 'exportTimeout';
    } else if (error?.status === 0 || code === 'NETWORK_ERROR') {
      messageKey = 'exportNetworkError';
    }
    showToast({ title: t('scan.results.exportErrorTitle'), message: t(`scan.results.${messageKey}`) });
  } finally {
    isExportingReport.value = false;
  }
};

const resetEditor = async () => {
  clearCurrentHistorySelection();
  scanStore.resetText();
  scanStore.resetResult();
  highlightedPreviewHtml.value = '';
  editorMode.value = 'edit';
  await nextTick();
  syncEditorFromStore();
  scanStore.commitDraftToStorage();
};

const applyPolishSuggestion = (polishText) => {
  if (!polishText) return;
  triggerComingSoon(t('scan.results.polish'));
};

const triggerUpload = () => {
  scanStore.resetError();
  fileInput.value?.click();
};

const onFileChange = async (event) => {
  const [file] = event.target.files || [];
  if (!file) return;
  try {
    const imported = await scanStore.readFile(file);
    if (!imported) return;
    clearCurrentHistorySelection();
    scanStore.resetResult();
    highlightedPreviewHtml.value = '';
    editorMode.value = 'edit';
    nextTick(() => {
      syncEditorFromStore();
    });
    markOnboardingStep('upload');
  } catch (error) {
    showUploadFailureToast(error);
  } finally {
    event.target.value = '';
    scanStore.commitDraftToStorage();
  }
};

const triggerMultiUpload = () => {
  newMenuOpen.value = false;
  triggerComingSoon(t('scan.nav.multiUpload'));
};

const onDragEnter = () => {
  dragActive.value = true;
};

const onDragOver = () => {
  dragActive.value = true;
};

const onDragLeave = () => {
  dragActive.value = false;
};

const onDrop = async (event) => {
  dragActive.value = false;
  const files = event.dataTransfer?.files;
  if (!files?.length) return;
  try {
    const imported = await scanStore.readFiles(files);
    if (!imported) return;
    clearCurrentHistorySelection();
    scanStore.resetResult();
    highlightedPreviewHtml.value = '';
    editorMode.value = 'edit';
    nextTick(() => {
      syncEditorFromStore();
    });
    markOnboardingStep('upload');
  } catch (error) {
    showUploadFailureToast(error);
  } finally {
    scanStore.commitDraftToStorage();
  }
};

const goToProfile = () => {
  setActivePanel('profile');
};

const startNewScan = () => {
  newMenuOpen.value = false;
  setActivePanel('document');
  clearCurrentHistorySelection();
  scanStore.resetAll();
  scanStore.resetResult();
  highlightedPreviewHtml.value = '';
  editorMode.value = 'edit';
  activeResultTab.value = 'scan';
  nextTick(() => {
    syncEditorFromStore();
  });
  scanStore.commitDraftToStorage();
};

const toggleNewMenu = () => {
  newMenuOpen.value = !newMenuOpen.value;
};

const onGlobalClick = (event) => {
  if (!newMenuOpen.value) return;
  const target = event.target;
  if (newMenuRef.value?.contains(target) || newMenuButtonRef.value?.contains(target)) return;
  newMenuOpen.value = false;
};

</script>

<style scoped>
.workbench-theme {
  --workbench-history-width: 224px;
  --workbench-results-width: 320px;
  --workbench-document-gutter: 24px;
}

.home-surface {
  border: 1px solid #e4e9f0;
  background: #fff;
  box-shadow: 0 2px 6px rgb(24 34 48 / 0.035);
}

.home-overview {
  border: 1px solid #adc6e9;
  background: linear-gradient(135deg, #d4e3fb, #bbd1f0);
  box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.65), 0 4px 14px rgb(36 86 199 / 0.07);
}

.home-overview h2 {
  text-wrap: balance;
}

.workbench-theme .workbench-navigation {
  background: linear-gradient(165deg, #fff 25%, #f0f4fc);
}

.workbench-theme .nav-item.liquid-glass {
  min-height: 42px;
  margin-bottom: 8px;
  border-radius: 999px;
  border-color: rgb(255 255 255 / 0.65);
}

.workbench-theme .nav-item.liquid-glass-selected {
  color: #2456c7;
}

.workbench-nav-selection,
.workbench-mode-selection {
  position: absolute;
  border-radius: 999px;
  pointer-events: none;
  transition: transform 200ms cubic-bezier(0.2, 0.7, 0.2, 1);
}

.workbench-nav-selection {
  inset: 0 0 auto;
  height: calc((100% - 8px) / 2);
}

.workbench-nav-selection.is-document {
  transform: translateY(calc(100% + 8px));
}

.workbench-mode-selection {
  inset: 4px auto 4px 4px;
  width: calc((100% - 8px) / 2);
}

.workbench-mode-selection.is-preview {
  transform: translateX(100%);
}

.workbench-theme .workbench-panel-navigation .nav-item {
  margin-bottom: 0;
}

.workbench-theme .workbench-panel-navigation .nav-item.liquid-glass-selected {
  background: transparent;
  border-color: transparent;
  box-shadow: none;
  -webkit-backdrop-filter: none;
  backdrop-filter: none;
}

.workbench-theme .workbench-new {
  transform: none;
}

.workbench-theme .workbench-new :is(svg, span) {
  color: inherit;
}

.workbench-document-header {
  background: rgb(248 250 254 / 0.84);
  padding-inline: 0;
}

.workbench-header-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: 12px;
  padding-inline: var(--workbench-document-gutter);
}

.workbench-document-meta {
  grid-column: 1 / -1;
  min-width: 0;
}

.workbench-document-meta > span:last-child {
  overflow-wrap: anywhere;
}

.workbench-document {
  padding-inline: var(--workbench-document-gutter);
}

.mode-button:disabled {
  cursor: not-allowed;
  opacity: 0.45;
}

.workbench-theme .workbench-history,
.workbench-theme .workbench-results {
  background: rgb(255 255 255 / 0.72);
}

.workbench-theme .document-paper {
  box-shadow: 0 2px 4px rgb(24 34 48 / 0.04), 0 8px 24px rgb(24 34 48 / 0.05);
}

.workbench-theme .analysis-summary {
  box-shadow: 0 2px 6px rgb(24 34 48 / 0.06);
  border-color: #e4e9f0;
}

.analysis-track {
  background: #eef1f5;
}

.analysis-bar-ai {
  background: #3478f6;
  border-radius: inherit;
}

.analysis-bar-human {
  background: #0787a5;
  border-radius: inherit;
}

.result-panel-toggle {
  display: grid;
  width: 44px;
  height: 44px;
  place-items: center;
  border: 1px solid #e4e9f0;
  border-radius: 50%;
  color: #526078;
  background: #fff;
  box-shadow: 0 2px 8px rgb(24 34 48 / .12);
}
.result-panel-toggle:hover { background: #f4f7fc; }
.result-panel-toggle:focus-visible { outline: 2px solid #3478f6; outline-offset: 3px; }
.has-results .result-panel-viewport {
  min-width: 0;
  overflow: hidden;
  border-radius: 16px;
  background: #fff;
  box-shadow: 0 2px 4px rgb(24 34 48 / .04), 0 8px 24px rgb(24 34 48 / .05);
  transition: opacity 250ms ease, transform 320ms cubic-bezier(.22, 1, .36, 1);
}
.is-results-collapsed .result-panel-viewport,
.is-results-entering .result-panel-viewport { opacity: 0; transform: translateX(24px); }
.is-results-entering .workbench-body,
.is-results-entering .result-panel-viewport { transition: none; }
@media (max-width: 1023px) {
  .has-results .workbench-results { min-height: 0; border: 0; background: transparent; padding: 0 16px calc(128px + env(safe-area-inset-bottom)); }
  .result-panel-toggle { align-self: flex-end; margin: 0 0 12px; }
  .has-results .result-panel-viewport { max-height: 70vh; overflow-y: auto; transition: max-height 320ms ease, opacity 250ms ease, transform 320ms ease; }
  .is-results-collapsed .result-panel-viewport,
  .is-results-entering .result-panel-viewport { max-height: 0; }
}

.result-paragraph { overflow-wrap: anywhere; }
.corpus-expression-button {
  background: #fff0bc;
  color: #6b5014;
  overflow-wrap: anywhere;
  transition: background-color 150ms ease;
}
.corpus-expression-button:hover,
.corpus-expression-button.is-active { background: #f5d978; }
.preview-surface :deep(.corpus-preview-hit) {
  border-radius: 3px;
  padding-block: 2px;
  background: #fff0bc;
  color: inherit;
  box-decoration-break: clone;
  -webkit-box-decoration-break: clone;
}
.preview-surface :deep(.corpus-source-paragraph) { white-space: pre-wrap; }
.preview-surface :deep(.corpus-preview-hit.is-active) {
  background: #f5d978;
  outline: 2px solid #b58928;
  outline-offset: 2px;
}

.toolbar-glass {
  background: linear-gradient(170deg, rgb(255 255 255 / 0.6), rgb(255 255 255 / 0.24) 48%, rgb(233 239 249 / 0.4));
  box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.75), 0 6px 20px rgb(35 55 85 / 0.1);
  -webkit-backdrop-filter: blur(9px) saturate(165%);
  backdrop-filter: blur(9px) saturate(165%);
}

.toolbar-glass .toolbar-button {
  min-height: 36px;
  border-color: transparent;
  background: transparent;
  color: #344054;
}

.toolbar-glass .toolbar-button:hover {
  background: rgb(255 255 255 / 0.6);
}

.toolbar-glass :deep(.toolbar-font-size) {
  padding: 8px;
  border-color: transparent;
  background: transparent;
  box-shadow: none;
}

.toolbar-glass :deep(.toolbar-font-options) {
  bottom: calc(100% + 8px);
  min-width: 100px;
  margin-top: 0;
}

@media (min-width: 1024px) {
  .workbench-document-view.has-results {
    --workbench-history-width: clamp(168px, 14vw, 224px);
  }
  .has-results .workbench-body {
    display: grid;
    grid-template-columns: var(--workbench-history-width) minmax(0, 1.22fr) minmax(0, 1fr);
    transition: grid-template-columns 320ms cubic-bezier(.22, 1, .36, 1);
  }
  .has-results.is-results-collapsed .workbench-body,
  .has-results.is-results-entering .workbench-body {
    grid-template-columns: var(--workbench-history-width) minmax(0, 2.22fr) minmax(0, 0fr);
  }
  .has-results .workbench-history,
  .has-results .workbench-results { width: auto; min-width: 0; }
  .has-results .workbench-results {
    position: sticky;
    top: 10rem;
    align-self: start;
    height: calc(100dvh - 10rem - 64px);
    margin-block: 32px;
    min-height: 0;
    border: 0;
    background: transparent;
  }
  .has-results .result-panel-viewport {
    height: 100%;
    margin-right: 24px;
  }
  .has-results .result-panel-frame {
    min-width: 320px;
    overflow-y: auto;
    overscroll-behavior: contain;
  }
  .result-panel-toggle {
    position: absolute;
    z-index: 5;
    top: 50%;
    left: -44px;
    transform: translateY(-50%);
  }
  .has-results .workbench-document-meta { flex-wrap: wrap; }
  .workbench-navigation {
    position: sticky;
    top: calc(4rem + 1px);
    height: calc(100vh - 4rem - 1px);
    height: calc(100dvh - 4rem - 1px);
  }

  .workbench-header-grid {
    grid-template-columns: var(--workbench-history-width) minmax(0, 1fr) var(--workbench-results-width);
    column-gap: 0;
    padding-inline: 0;
  }
  .workbench-mode-controls {
    grid-area: 1 / 1 / 2 / 3;
    padding-left: 16px;
    padding-right: 120px;
  }
  .workbench-document-meta {
    grid-area: 1 / 3;
    padding-inline: 24px;
  }
  .workbench-history {
    width: var(--workbench-history-width);
  }
  .workbench-results {
    width: var(--workbench-results-width);
  }
}

@media (prefers-reduced-motion: reduce) {
  .has-results .workbench-body,
  .has-results .result-panel-viewport,
  .result-view-switch .workbench-mode-selection,
  .result-view-switch button,
  .corpus-expression-button { transition: none; }
}

@media (min-width: 1280px) {
  .workbench-theme {
    --workbench-history-width: 264px;
    --workbench-results-width: 360px;
  }
}

@media (max-width: 639px) {
  .workbench-theme {
    --workbench-document-gutter: 16px;
  }
  .workbench-document-header {
    position: relative;
    top: auto;
    padding-block: 16px;
  }
  .workbench-document {
    padding: 20px 16px;
  }
  .workbench-theme .editor-surface,
  .workbench-theme .preview-surface {
    padding: 24px 20px 144px;
  }
  .workbench-results {
    padding-bottom: 128px;
  }
  .workbench-toolbar {
    bottom: max(12px, env(safe-area-inset-bottom));
  }
}

@media (prefers-reduced-transparency: reduce) {
  .toolbar-glass {
    background: #f8fafc;
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
  }
}

@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
  .toolbar-glass {
    background: #f8fafc;
  }
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.15s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.nav-item {
  @apply relative flex w-full items-center justify-center gap-3 rounded-2xl border border-transparent px-3 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-100 xl:justify-start xl:text-sm;
}
.nav-item--active {
  @apply bg-primary-50 text-slate-900;
}
.nav-item--disabled {
  @apply cursor-not-allowed opacity-50 hover:bg-transparent;
}
.nav-label {
  @apply hidden xl:inline;
}
.nav-indicator {
  @apply h-6 w-1 rounded-full bg-transparent transition;
}
.nav-indicator--active {
  @apply bg-primary-500;
}
.menu-item {
  @apply flex w-full items-center justify-between rounded-xl px-3 py-2 text-sm text-slate-600 transition hover:bg-slate-100;
}
.menu-item--disabled {
  @apply cursor-not-allowed opacity-50 hover:bg-transparent;
}

.toolbar-button {
  @apply inline-flex items-center rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-600 transition hover:border-primary-200 hover:text-primary-600;
}

.toolbar-select select {
  @apply rounded-full border border-slate-200 bg-white px-2 py-1 text-slate-600 focus:outline-none;
}

.editor-surface {
  @apply h-full overflow-y-auto px-8 pt-8 pb-48 text-base leading-7 text-slate-700 focus:outline-none;
  font-family: 'Plus Jakarta Sans', 'Inter', system-ui, sans-serif;
  overflow-wrap: anywhere;
  word-break: break-word;
}

.editor-surface :deep(*) {
  max-width: 100%;
  overflow-wrap: anywhere;
  word-break: break-word;
}

.editor-surface:empty::before {
  content: attr(data-placeholder);
  @apply text-slate-400;
}

.preview-surface {
  @apply h-full overflow-y-auto px-8 pt-8 pb-48 text-base leading-7 text-slate-700;
  overflow-wrap: anywhere;
  word-break: break-word;
}

.preview-surface :deep(*) {
  max-width: 100%;
  overflow-wrap: anywhere;
  word-break: break-word;
}

.result-sentence-text {
  overflow-wrap: anywhere;
  word-break: break-word;
}

.result-sentence-text :deep(*) {
  max-width: 100%;
  overflow-wrap: anywhere;
  word-break: break-word;
}

.highlight-chip {
  @apply rounded-xl px-1.5 py-0.5;
  overflow-wrap: anywhere;
  word-break: break-word;
}

:deep(.highlight-chip) {
  overflow-wrap: anywhere;
  word-break: break-word;
}

:deep(.highlight-chip--structured) {
  -webkit-box-decoration-break: clone;
  box-decoration-break: clone;
  border-radius: 0.75rem;
  padding: 0.08rem 0.32rem;
  line-height: inherit;
  overflow-wrap: anywhere;
  word-break: break-word;
}

:deep(.highlight-chip.is-linked-active) {
  box-shadow: 0 0 0 2px rgba(15, 23, 42, 0.16);
  filter: saturate(1.15) brightness(0.98);
}

.function-chip {
  @apply inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold transition;
}

</style>
