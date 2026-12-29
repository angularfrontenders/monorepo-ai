import type { StorybookConfig } from '@storybook/angular';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const config: StorybookConfig = {
    stories: ['../../../libs/**/*.mdx', '../../../libs/**/*.stories.@(js|jsx|ts|tsx)'],
    addons: [getAbsolutePath('@storybook/addon-docs'), getAbsolutePath('@storybook/addon-a11y'), getAbsolutePath('@storybook/addon-links')],
    framework: {
        name: getAbsolutePath('@storybook/angular'),
        options: {}
    },
    docs: {
        defaultName: 'Documentación'
    },
    tags: {
        hidden: {
            hideFromSidebar: true,
            hideFromFilterPanel: true
        }
    },
    staticDirs: [
        { from: '../src/assets/angular-frontenders-icon.svg', to: 'favicon.svg' },
        { from: '../src/assets', to: '/assets' },
        { from: '../src/fonts', to: '/fonts' },
        { from: '../src/styles/af-typography.css', to: 'af-typography.css' }
    ],
    storySorts: [{ order: ['Documentation', 'Components'] }]
};

export default config;

/**
 * This function is used to resolve the absolute path of a package.
 * It is needed in projects that are set up within a monorepo.
 */
function getAbsolutePath(value: string): string {
    return dirname(fileURLToPath(import.meta.resolve(`${value}/package.json`)));
}

// To customize your webpack configuration you can use the webpackFinal field.
// Check https://storybook.js.org/docs/react/builders/webpack#extending-storybooks-webpack-config
// and https://nx.dev/recipes/storybook/custom-builder-configs
