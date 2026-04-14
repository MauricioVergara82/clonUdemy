const { src, dest, watch, series, parallel } = require('gulp');

// Compilar CSS
const sass = require('gulp-sass')(require('sass'));
const purgecss = require('gulp-purgecss');
const rename = require('gulp-rename');

// Imagenes
const imagemin = require('gulp-imagemin');

// Preparar archivos para Pages
function pages() {
    return src(['index.html', 'build/**/*'], { base: '.' })
        .pipe(dest('dist'));
}

function css() {
    return src('src/scss/app.scss') // Identificar el archivo principal
        .pipe(sass()) // Compilar SASS
        .pipe(dest('build/css')) // Exportarlo o guardarlo en una ubicación
}

function cssbuild() {
    return src('build/css/app.css')
        .pipe(rename({
            suffix: '.min'
        }))
        .pipe(purgecss({
            content: ['index.html']
        }))
        .pipe(dest('build/css'))
}

function dev(done) {
    watch('src/scss/**/*.scss', series(css, cssbuild));
    watch('src/img/**/*', imagenes);
    done();
}

function imagenes() {
    return src('src/img/**/*')
        .pipe(imagemin({ optimizationLevel: 3 }))
        .pipe(dest('build/img'))
}

const build = series(
    parallel(css, imagenes),
    cssbuild
);

exports.css = css;
exports.dev = dev;
exports.imagenes = imagenes;
exports.pages = series(build, pages);
exports.default = series(build, dev);
exports.build = build;
