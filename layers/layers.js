var wms_layers = [];


        var lyr_GoogleSatelite_0 = new ol.layer.Tile({
            'title': 'Google Satelite',
            'type': 'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
    attributions: ' ',
                url: 'http://mt0.google.com/vt/lyrs=s&hl=en&x={x}&y={y}&z={z}'
            })
        });
var format_UnsurGeografis_1 = new ol.format.GeoJSON();
var features_UnsurGeografis_1 = format_UnsurGeografis_1.readFeatures(json_UnsurGeografis_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_UnsurGeografis_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_UnsurGeografis_1.addFeatures(features_UnsurGeografis_1);
var lyr_UnsurGeografis_1 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_UnsurGeografis_1, 
                style: style_UnsurGeografis_1,
                interactive: true,
    title: 'Unsur Geografis<br />\
    <img src="styles/legend/UnsurGeografis_1_0.png" /> Jalan<br />\
    <img src="styles/legend/UnsurGeografis_1_1.png" /> Sungai<br />\
    <img src="styles/legend/UnsurGeografis_1_2.png" /> <br />'
        });
var format_Tanah_Kas_Desa_2 = new ol.format.GeoJSON();
var features_Tanah_Kas_Desa_2 = format_Tanah_Kas_Desa_2.readFeatures(json_Tanah_Kas_Desa_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Tanah_Kas_Desa_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Tanah_Kas_Desa_2.addFeatures(features_Tanah_Kas_Desa_2);
var lyr_Tanah_Kas_Desa_2 = new ol.layer.Vector({
                declutter: true,
                source:jsonSource_Tanah_Kas_Desa_2, 
                style: style_Tanah_Kas_Desa_2,
                interactive: true,
    title: 'Tanah_Kas_Desa<br />\
    <img src="styles/legend/Tanah_Kas_Desa_2_0.png" /> Pengarem-Arem<br />\
    <img src="styles/legend/Tanah_Kas_Desa_2_1.png" /> Plungguh<br />\
    <img src="styles/legend/Tanah_Kas_Desa_2_2.png" /> Tanah Kas Desa<br />\
    <img src="styles/legend/Tanah_Kas_Desa_2_3.png" /> <br />'
        });

lyr_GoogleSatelite_0.setVisible(true);lyr_UnsurGeografis_1.setVisible(true);lyr_Tanah_Kas_Desa_2.setVisible(true);
var layersList = [lyr_GoogleSatelite_0,lyr_UnsurGeografis_1,lyr_Tanah_Kas_Desa_2];
lyr_UnsurGeografis_1.set('fieldAliases', {'Id': 'Id', 'kete': 'kete', 'Unsur': 'Unsur', });
lyr_Tanah_Kas_Desa_2.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Nama': 'Nama', 'Existing': 'Existing', 'Dusun': 'Dusun', 'TKD_1': 'TKD_1', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_UnsurGeografis_1.set('fieldImages', {'Id': 'Range', 'kete': 'TextEdit', 'Unsur': 'TextEdit', });
lyr_Tanah_Kas_Desa_2.set('fieldImages', {'OBJECTID': 'TextEdit', 'Nama': 'TextEdit', 'Existing': 'TextEdit', 'Dusun': 'TextEdit', 'TKD_1': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_UnsurGeografis_1.set('fieldLabels', {'Id': 'no label', 'kete': 'no label', 'Unsur': 'no label', });
lyr_Tanah_Kas_Desa_2.set('fieldLabels', {'OBJECTID': 'no label', 'Nama': 'inline label', 'Existing': 'inline label', 'Dusun': 'inline label', 'TKD_1': 'inline label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', });
lyr_Tanah_Kas_Desa_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});