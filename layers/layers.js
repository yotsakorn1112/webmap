var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format__1 = new ol.format.GeoJSON();
var features__1 = format__1.readFeatures(json__1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__1.addFeatures(features__1);
var lyr__1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__1, 
                style: style__1,
                popuplayertitle: 'ผังแปลงเกษตรกรรมดิจิทัล ตำบลปวนพุ อำเภอหนองหิน',
                interactive: true,
                title: '<img src="styles/legend/_1.png" /> ผังแปลงเกษตรกรรมดิจิทัล ตำบลปวนพุ อำเภอหนองหิน'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr__1.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr__1];
lyr__1.set('fieldAliases', {'AREA_ID': 'AREA_ID', 'PAR_ACT': 'PAR_ACT', 'PAR_ID': 'PAR_ID', 'TYPE_CODE': 'TYPE_CODE', 'DETAIL_CODE': 'DETAIL_CODE', 'BREED_CODE': 'BREED_CODE', 'ชนิดพืช': 'ชนิดพืช', 'ประเภทพืช': 'ประเภทพืช', 'พันธุ์': 'พันธุ์', 'ACT': 'ACT', 'ACT_RAI_ORI': 'ACT_RAI_ORI', 'พื้นที่กิจกรรม (ไร่)': 'พื้นที่กิจกรรม (ไร่)', 'DIS_RAI': 'DIS_RAI', 'PLANT_DATE': 'PLANT_DATE', 'PRODUCE_DATE': 'PRODUCE_DATE', 'YEAR_ACT': 'YEAR_ACT', 'CREATE_DATE': 'CREATE_DATE', 'UPDATE_DATE': 'UPDATE_DATE', 'STATUS_DEL': 'STATUS_DEL', 'PUBLIC_STATUS': 'PUBLIC_STATUS', 'TYPE_SUPPORT': 'TYPE_SUPPORT', 'CENTER_ID': 'CENTER_ID', 'DOC_TYPE_ID': 'DOC_TYPE_ID', 'ประเภทเอกสารสิทธิ์': 'ประเภทเอกสารสิทธิ์', 'P_CODE': 'P_CODE', 'A_CODE': 'A_CODE', 'T_CODE': 'T_CODE', 'หมู่ที่': 'หมู่ที่', 'เลขที่เอกสารสิทธิ์': 'เลขที่เอกสารสิทธิ์', 'ZONE': 'ZONE', 'X': 'X', 'Y': 'Y', 'LAT': 'LAT', 'LNG': 'LNG', 'พื้นที่ทั้งหมด (ไร่)': 'พื้นที่ทั้งหมด (ไร่)', 'IDCARD': 'IDCARD', 'ชื่อ': 'ชื่อ', 'นามสกุล': 'นามสกุล', 'กิจกรรม ปี': 'กิจกรรม ปี', 'UPDATE_PUBLIC_DATE': 'UPDATE_PUBLIC_DATE', 'd_name': 'd_name', 'จังหวัด': 'จังหวัด', 'อำเภอ': 'อำเภอ', 'ตำบล': 'ตำบล', 'intersects_perc': 'intersects_perc', 'data_org': 'data_org', 'parcel_user_id': 'parcel_user_id', 'parcel_area_rai': 'parcel_area_rai', 'parcel_create_date': 'parcel_create_date', 'parcel_update_date': 'parcel_update_date', 'parcel_lat': 'parcel_lat', 'parcel_lng': 'parcel_lng', 'geojson': 'geojson', 'submmit_date': 'submmit_date', 'sts': 'sts', });
lyr__1.set('fieldImages', {'AREA_ID': 'Range', 'PAR_ACT': 'Range', 'PAR_ID': 'TextEdit', 'TYPE_CODE': 'Range', 'DETAIL_CODE': 'Range', 'BREED_CODE': 'Range', 'ชนิดพืช': 'TextEdit', 'ประเภทพืช': 'TextEdit', 'พันธุ์': 'TextEdit', 'ACT': 'Range', 'ACT_RAI_ORI': 'TextEdit', 'พื้นที่กิจกรรม (ไร่)': 'TextEdit', 'DIS_RAI': 'TextEdit', 'PLANT_DATE': 'Range', 'PRODUCE_DATE': 'Range', 'YEAR_ACT': 'Range', 'CREATE_DATE': 'TextEdit', 'UPDATE_DATE': 'TextEdit', 'STATUS_DEL': 'CheckBox', 'PUBLIC_STATUS': 'Range', 'TYPE_SUPPORT': 'Range', 'CENTER_ID': 'Range', 'DOC_TYPE_ID': 'Range', 'ประเภทเอกสารสิทธิ์': 'TextEdit', 'P_CODE': 'Range', 'A_CODE': 'Range', 'T_CODE': 'Range', 'หมู่ที่': 'Range', 'เลขที่เอกสารสิทธิ์': 'TextEdit', 'ZONE': 'Range', 'X': 'TextEdit', 'Y': 'TextEdit', 'LAT': 'TextEdit', 'LNG': 'TextEdit', 'พื้นที่ทั้งหมด (ไร่)': 'TextEdit', 'IDCARD': 'TextEdit', 'ชื่อ': 'TextEdit', 'นามสกุล': 'TextEdit', 'กิจกรรม ปี': 'Range', 'UPDATE_PUBLIC_DATE': 'Range', 'd_name': 'TextEdit', 'จังหวัด': 'TextEdit', 'อำเภอ': 'TextEdit', 'ตำบล': 'TextEdit', 'intersects_perc': 'CheckBox', 'data_org': 'TextEdit', 'parcel_user_id': 'TextEdit', 'parcel_area_rai': 'TextEdit', 'parcel_create_date': 'Range', 'parcel_update_date': 'TextEdit', 'parcel_lat': 'TextEdit', 'parcel_lng': 'TextEdit', 'geojson': 'TextEdit', 'submmit_date': 'TextEdit', 'sts': 'TextEdit', });
lyr__1.set('fieldLabels', {'AREA_ID': 'hidden field', 'PAR_ACT': 'hidden field', 'PAR_ID': 'hidden field', 'TYPE_CODE': 'hidden field', 'DETAIL_CODE': 'hidden field', 'BREED_CODE': 'hidden field', 'ชนิดพืช': 'inline label - always visible', 'ประเภทพืช': 'inline label - always visible', 'พันธุ์': 'inline label - always visible', 'ACT': 'hidden field', 'ACT_RAI_ORI': 'hidden field', 'พื้นที่กิจกรรม (ไร่)': 'inline label - always visible', 'DIS_RAI': 'hidden field', 'PLANT_DATE': 'hidden field', 'PRODUCE_DATE': 'hidden field', 'YEAR_ACT': 'hidden field', 'CREATE_DATE': 'hidden field', 'UPDATE_DATE': 'hidden field', 'STATUS_DEL': 'hidden field', 'PUBLIC_STATUS': 'hidden field', 'TYPE_SUPPORT': 'hidden field', 'CENTER_ID': 'hidden field', 'DOC_TYPE_ID': 'hidden field', 'ประเภทเอกสารสิทธิ์': 'hidden field', 'P_CODE': 'hidden field', 'A_CODE': 'hidden field', 'T_CODE': 'hidden field', 'หมู่ที่': 'hidden field', 'เลขที่เอกสารสิทธิ์': 'hidden field', 'ZONE': 'hidden field', 'X': 'hidden field', 'Y': 'hidden field', 'LAT': 'hidden field', 'LNG': 'hidden field', 'พื้นที่ทั้งหมด (ไร่)': 'hidden field', 'IDCARD': 'hidden field', 'ชื่อ': 'inline label - always visible', 'นามสกุล': 'inline label - visible with data', 'กิจกรรม ปี': 'hidden field', 'UPDATE_PUBLIC_DATE': 'hidden field', 'd_name': 'hidden field', 'จังหวัด': 'hidden field', 'อำเภอ': 'hidden field', 'ตำบล': 'hidden field', 'intersects_perc': 'hidden field', 'data_org': 'hidden field', 'parcel_user_id': 'hidden field', 'parcel_area_rai': 'hidden field', 'parcel_create_date': 'hidden field', 'parcel_update_date': 'hidden field', 'parcel_lat': 'hidden field', 'parcel_lng': 'hidden field', 'geojson': 'hidden field', 'submmit_date': 'hidden field', 'sts': 'hidden field', });
lyr__1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});