/*
 * Basic responsive mashup template
 * @owner Enter you name here (xxx)
 */
/*
 *    Fill in host and port for Qlik engine
 */
var prefix = window.location.pathname.substr( 0, window.location.pathname.toLowerCase().lastIndexOf( "/extensions" ) + 1 );
var config = {
	host: window.location.hostname,
	prefix: prefix,
	port: window.location.port,
	isSecure: window.location.protocol === "https:"
};
require.config( {
	baseUrl: ( config.isSecure ? "https://" : "http://" ) + config.host + (config.port ? ":" + config.port : "") + config.prefix + "resources"
} );

require( ["js/qlik"], function ( qlik ) {
	qlik.setOnError( function ( error ) {
		$( '#popupText' ).append( error.message + "<br>" );
		$( '#popup' ).fadeIn( 1000 );
	} );
	$( "#closePopup" ).click( function () {
		$( '#popup' ).hide();
	} );

	//callbacks -- inserted here --
	//open apps -- inserted here --
	var app = qlik.openApp('47f6bff5-f95e-4893-8909-e5c9312b3f81', config);
	var app1 = qlik.openApp('b4c8cd2f-3833-482b-a921-bfb5a66707f1', config);

	var app2 = qlik.openApp('ba9ca768-bd32-4c4a-b06f-b4e7e9e501bd', config);

	var app3 = qlik.openApp('2c47f52f-9666-4d61-b284-cf4424b80d6a', config);


	//get objects -- inserted here --
	
	app3.getObject('QV02','xLTpeC');
	
	app2.getObject('QV01','xLTpeC');
	
	
	
	
	
	
	//create cubes and lists -- inserted here --

} );
