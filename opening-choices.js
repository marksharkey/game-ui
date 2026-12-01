const h = require('react').createElement;

function OpeningChoices({ label, name, options, value, defaultValue, onChange, id }) {
  return h('fieldset', { className: 'pp-opening-choices', id },
    h('legend', null, label),
    options.map(option => h('label', { key: option.value },
      h('input', { type: 'radio', name, value: option.value,
        ...(onChange ? { checked: value === option.value, onChange: () => onChange(option.value) }
          : { defaultChecked: defaultValue === option.value }) }),
      h('span', null, h('strong', null, option.label), h('small', null, option.description)))));
}

module.exports = OpeningChoices;
