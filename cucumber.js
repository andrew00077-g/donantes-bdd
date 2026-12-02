module.exports = {
  default: {
    paths: ['features/**/*.feature'],
    require: [
      'features/support/**/*.js',
      'features/step_definitions/**/*.js'
    ],
    format: ['@serenity-js/cucumber'],
    language: 'es'
  }
};
