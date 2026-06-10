const lintCommand = () => 'yarn lint';

export default {
  '*.{ts,tsx}': [lintCommand],
};
