export default {
    resolve: {
        extensions: ['...', '.ts'],
    },
    devtool: 'source-map',
    experiments: {
        outputModule: true,
    },
    output: {
        library: {
            type: 'module'
        },
    },
    entry: {
        library: './lib'
    },
    module: {
        rules: [{
            test: /\.ts/,
            use: {
                loader: 'ts-loader',
                options: {
                    onlyCompileBundledFiles: true,
                }
            }
        }]
    }
}
