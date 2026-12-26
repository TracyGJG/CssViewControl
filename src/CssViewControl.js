export default function CssViewControl(initialView, DOM = document.body) {
  const ACTUATORS = DOM.querySelectorAll('[data-select-view]');
  const VIEWS = [...DOM.querySelectorAll('[data-view]')].map(
    (view) => view.dataset.view,
  );
  const DOCUMENT = DOM.ownerDocument;

  ACTUATORS.forEach((actuator) => {
    if (!VIEWS.includes(actuator.dataset.selectView)) {
      console.warn(
        `Actuator found without a view (${actuator.dataset.selectView})`,
      );
      actuator.setAttribute('hidden', true);
    }
  });

  VIEWS.forEach((view) => {
    if (
      !DOM.querySelector(`[data-select-view="${view}"]`) &&
      view !== initialView
    )
      console.warn(`View (${view}) found without an actuator.`);
  });

  const styleEl = DOCUMENT.createElement('style');
  styleEl.innerText = `${VIEWS.map((view) => `[data-current-view='${view}'] [data-view='${view}']`).join()}{display: grid;}`;
  DOCUMENT.head.appendChild(styleEl);

  ACTUATORS.forEach((actuator) =>
    actuator.addEventListener('click', ({ target }) => {
      DOM.dataset.currentView = target.dataset.selectView;
    }),
  );

  DOM.querySelectorAll('.sectioned').forEach(CssSectionControl);
  DOM.dataset.currentView = initialView;

  function CssSectionControl(SECTION) {
    const ACTUATORS = SECTION.querySelectorAll('[data-select-section]');
    const SECTIONS = [...SECTION.querySelectorAll('[data-section]')].map(
      (_section) => _section.dataset.section,
    );

    ACTUATORS.forEach((actuator) => {
      if (!SECTIONS.includes(actuator.dataset.selectSection)) {
        console.warn(
          `Actuator found without a valid section (${actuator.dataset.selectSection})`,
        );
        actuator.setAttribute('hidden', true);
      }
    });

    SECTIONS.forEach((section) => {
      if (!SECTION.querySelector(`[data-select-section="${section}"]`))
        console.warn(`Section (${section}) found without an actuator.`);
    });

    styleEl.innerText += `${SECTIONS.map((section) => `[data-current-section='${section}'] [data-section='${section}']`).join()}{display: grid;}`;

    ACTUATORS.forEach((actuator) =>
      actuator.addEventListener('click', ({ target }) => {
        SECTION.dataset.currentSection = target.dataset.selectSection;
      }),
    );

    SECTION.dataset.currentSection = SECTIONS[0];
  }
}
