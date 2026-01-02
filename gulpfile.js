const gulp = require('gulp');
const sassCompiler = require('gulp-sass')(require('sass'));
const cleanCSS = require('gulp-clean-css');
const concat = require('gulp-concat');
const terser = require('gulp-terser');
const sourcemaps = require('gulp-sourcemaps');
const imagemin = require('gulp-imagemin');
const browserSync = require('browser-sync').create();

const paths = {
    scss: 'src/scss/**/*.scss',
    js: 'src/js/**/*.js',
    html: '*.html',
    assets: 'src/assets/**/*',
    images: 'src/assets/images/**/*',
    dist: 'dist/'
};

function styles() {
    return gulp.src(paths.scss)
        .pipe(sourcemaps.init())
        .pipe(sassCompiler().on('error', sassCompiler.logError))
        .pipe(cleanCSS())
        .pipe(sourcemaps.write('.'))
        .pipe(gulp.dest(paths.dist + 'css'))
        .pipe(browserSync.stream());
}

function scripts() {
    return gulp.src(paths.js)
        .pipe(sourcemaps.init())
        .pipe(concat('main.js'))
        .pipe(terser())
        .pipe(sourcemaps.write('.'))
        .pipe(gulp.dest(paths.dist + 'js'))
        .pipe(browserSync.stream());
}

function html() {
    return gulp.src(paths.html)
        .pipe(gulp.dest(paths.dist))
        .pipe(browserSync.stream());
}

function assets() {
    return gulp.src(paths.assets)
        .pipe(gulp.dest(paths.dist + 'assets'))
        .pipe(browserSync.stream());
}

function images() {
    return gulp.src(paths.images)
        .pipe(imagemin())
        .pipe(gulp.dest(paths.dist + 'assets/images'))
        .pipe(browserSync.stream());
}

function serve() {
    browserSync.init({ server: paths.dist });
    gulp.watch(paths.scss, styles);
    gulp.watch(paths.js, scripts);
    gulp.watch(paths.html, html);
    gulp.watch(paths.assets, assets);
    gulp.watch(paths.images, images);
}

const build = gulp.series(styles, scripts, html, assets, images);
const dev = gulp.series(build, serve);

exports.styles = styles;
exports.scripts = scripts;
exports.html = html;
exports.assets = assets;
exports.images = images;
exports.serve = serve;
exports.build = build;
exports.default = dev;
