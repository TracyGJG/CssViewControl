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
  styleEl.innerText = `${VIEWS.map((view) => `[data-current-view='${view}'] [data-view='${view}']`).join()}{display: block;}`;
  DOCUMENT.head.appendChild(styleEl);

  ACTUATORS.forEach((actuator) =>
    actuator.addEventListener('click', ({ target }) => {
      DOM.dataset.currentView = target.dataset.selectView;
    }),
  );

  DOM.dataset.currentView = initialView;
}
