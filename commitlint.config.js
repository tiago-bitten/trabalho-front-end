export default {
    extends: ['@commitlint/config-conventional'],
    rules: {
        'type-enum': [
            2,
            'always',
            [
                'feat',
                'fix',
                'refactor',
                'test',
                'docs',
                'style',
                'chore',
                'ci',
                'build',
                'perf',
                'revert',
            ],
        ],
        'header-max-length': [2, 'always', 100],
    },
};
