var wms_layers = [];

var format_DesaIndonesia_0 = new ol.format.GeoJSON();
var features_DesaIndonesia_0 = format_DesaIndonesia_0.readFeatures(json_DesaIndonesia_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DesaIndonesia_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DesaIndonesia_0.addFeatures(features_DesaIndonesia_0);
var lyr_DesaIndonesia_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DesaIndonesia_0, 
                style: style_DesaIndonesia_0,
                popuplayertitle: 'Desa Indonesia',
                interactive: true,
                title: '<img src="styles/legend/DesaIndonesia_0.png" /> Desa Indonesia'
            });
var format_JalanDesaBantan_1 = new ol.format.GeoJSON();
var features_JalanDesaBantan_1 = format_JalanDesaBantan_1.readFeatures(json_JalanDesaBantan_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JalanDesaBantan_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JalanDesaBantan_1.addFeatures(features_JalanDesaBantan_1);
var lyr_JalanDesaBantan_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JalanDesaBantan_1, 
                style: style_JalanDesaBantan_1,
                popuplayertitle: 'Jalan Desa Bantan',
                interactive: true,
                title: '<img src="styles/legend/JalanDesaBantan_1.png" /> Jalan Desa Bantan'
            });
var format_bgndesabantan_2 = new ol.format.GeoJSON();
var features_bgndesabantan_2 = format_bgndesabantan_2.readFeatures(json_bgndesabantan_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_bgndesabantan_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_bgndesabantan_2.addFeatures(features_bgndesabantan_2);
var lyr_bgndesabantan_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_bgndesabantan_2, 
                style: style_bgndesabantan_2,
                popuplayertitle: 'bgn desa bantan',
                interactive: true,
                title: '<img src="styles/legend/bgndesabantan_2.png" /> bgn desa bantan'
            });
var format_gangdesabantan_3 = new ol.format.GeoJSON();
var features_gangdesabantan_3 = format_gangdesabantan_3.readFeatures(json_gangdesabantan_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_gangdesabantan_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_gangdesabantan_3.addFeatures(features_gangdesabantan_3);
var lyr_gangdesabantan_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_gangdesabantan_3, 
                style: style_gangdesabantan_3,
                popuplayertitle: 'gang desa bantan',
                interactive: true,
                title: '<img src="styles/legend/gangdesabantan_3.png" /> gang desa bantan'
            });

lyr_DesaIndonesia_0.setVisible(true);lyr_JalanDesaBantan_1.setVisible(true);lyr_bgndesabantan_2.setVisible(true);lyr_gangdesabantan_3.setVisible(true);
var layersList = [lyr_DesaIndonesia_0,lyr_JalanDesaBantan_1,lyr_bgndesabantan_2,lyr_gangdesabantan_3];
lyr_DesaIndonesia_0.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'KD_PROV': 'KD_PROV', 'KD_KABKOTA': 'KD_KABKOTA', 'KD_KEC': 'KD_KEC', 'KD_DESA': 'KD_DESA', 'NM_PROV': 'NM_PROV', 'NM_KABKOTA': 'NM_KABKOTA', 'NM_KEC': 'NM_KEC', 'NM_DESA': 'NM_DESA', 'LUAS_DESA': 'LUAS_DESA', });
lyr_JalanDesaBantan_1.set('fieldAliases', {'id': 'id', 'nama_jalan': 'nama_jalan', 'Keterangan': 'Keterangan', 'Panjang': 'Panjang', });
lyr_bgndesabantan_2.set('fieldAliases', {'id': 'id', 'bgn': 'bgn', 'foto': 'foto', });
lyr_gangdesabantan_3.set('fieldAliases', {'id': 'id', 'gang desa': 'gang desa', 'poto': 'poto', });
lyr_DesaIndonesia_0.set('fieldImages', {'OBJECTID': 'TextEdit', 'KD_PROV': 'TextEdit', 'KD_KABKOTA': 'TextEdit', 'KD_KEC': 'TextEdit', 'KD_DESA': 'TextEdit', 'NM_PROV': 'TextEdit', 'NM_KABKOTA': 'TextEdit', 'NM_KEC': 'TextEdit', 'NM_DESA': 'TextEdit', 'LUAS_DESA': 'TextEdit', });
lyr_JalanDesaBantan_1.set('fieldImages', {'id': 'TextEdit', 'nama_jalan': 'TextEdit', 'Keterangan': 'TextEdit', 'Panjang': 'TextEdit', });
lyr_bgndesabantan_2.set('fieldImages', {'id': 'TextEdit', 'bgn': 'TextEdit', 'foto': 'ExternalResource', });
lyr_gangdesabantan_3.set('fieldImages', {'id': '', 'gang desa': '', 'poto': '', });
lyr_DesaIndonesia_0.set('fieldLabels', {'OBJECTID': 'no label', 'KD_PROV': 'no label', 'KD_KABKOTA': 'no label', 'KD_KEC': 'no label', 'KD_DESA': 'no label', 'NM_PROV': 'no label', 'NM_KABKOTA': 'no label', 'NM_KEC': 'no label', 'NM_DESA': 'no label', 'LUAS_DESA': 'no label', });
lyr_JalanDesaBantan_1.set('fieldLabels', {'id': 'no label', 'nama_jalan': 'no label', 'Keterangan': 'no label', 'Panjang': 'no label', });
lyr_bgndesabantan_2.set('fieldLabels', {'id': 'no label', 'bgn': 'no label', 'foto': 'no label', });
lyr_gangdesabantan_3.set('fieldLabels', {'id': 'inline label - always visible', 'gang desa': 'no label', 'poto': 'no label', });
lyr_gangdesabantan_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});