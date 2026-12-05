( function () {
	// Light / dark theme, remembered on this device.
	var root = document.documentElement;
	var label = document.getElementById( 'theme-label' );
	function stored() { try { return localStorage.getItem( 'bss-docs-theme' ); } catch ( e ) { return null; } }
	function isDark() { var t = root.getAttribute( 'data-theme' ); return t ? t === 'dark' : window.matchMedia( '(prefers-color-scheme: dark)' ).matches; }
	function apply( t ) {
		if ( t ) { root.setAttribute( 'data-theme', t ); } else { root.removeAttribute( 'data-theme' ); }
		label.textContent = isDark() ? 'Light theme' : 'Dark theme';
	}
	apply( stored() );
	document.getElementById( 'theme-btn' ).addEventListener( 'click', function () {
		var next = isDark() ? 'light' : 'dark';
		try { localStorage.setItem( 'bss-docs-theme', next ); } catch ( e ) {}
		apply( next );
	} );

	// Contents menu on small screens.
	var side = document.getElementById( 'side' );
	var btn = side.querySelector( '.menu-btn' );
	function setOpen( open ) { side.classList.toggle( 'open', open ); btn.setAttribute( 'aria-expanded', open ? 'true' : 'false' ); }
	btn.addEventListener( 'click', function () { setOpen( ! side.classList.contains( 'open' ) ); } );
	side.querySelectorAll( '.toc a' ).forEach( function ( a ) { a.addEventListener( 'click', function () { setOpen( false ); } ); } );
	document.addEventListener( 'keydown', function ( e ) { if ( e.key === 'Escape' && side.classList.contains( 'open' ) ) { setOpen( false ); btn.focus(); } } );

	// Highlight the section in view.
	var links = [].slice.call( document.querySelectorAll( '.toc a[href^="#"]' ) );
	var targets = links.map( function ( a ) { return document.getElementById( a.getAttribute( 'href' ).slice( 1 ) ); } ).filter( Boolean );
	if ( 'IntersectionObserver' in window ) {
		var io = new IntersectionObserver( function ( entries ) {
			entries.forEach( function ( en ) {
				if ( en.isIntersecting ) {
					links.forEach( function ( a ) { a.classList.toggle( 'is-active', a.getAttribute( 'href' ) === '#' + en.target.id ); } );
				}
			} );
		}, { rootMargin: '0px 0px -70% 0px' } );
		targets.forEach( function ( t ) { io.observe( t ); } );
	}
} )();
