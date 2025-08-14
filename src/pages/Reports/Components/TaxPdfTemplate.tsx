import {
  Page,
  Text,
  View,
  Document,
  StyleSheet,
  Font,
} from '@react-pdf/renderer';
import type { TaxDeclarationDetails } from 'src/types/tax.type';
import { usePeriodStore } from 'src/store/usePeriodStore';
import { useEffect } from 'react';
import dayjs from 'dayjs';

Font.register({
  family: 'SourceSansPro',
  fonts: [
    {
      src: 'https://fonts.gstatic.com/s/sourcesanspro/v14/6xK3dSBYKcSV-LCoeQqfX1RYOo3aPw.ttf',
    }, // font-style: normal, font-weight: normal
    {
      src: 'https://fonts.gstatic.com/s/sourcesanspro/v14/6xKydSBYKcSV-LCoeQqfX1RYOo3i54rAkA.ttf',
      fontWeight: 600,
    },
  ],
});

const TaxPdfTemplate = ({ data }: { data: Partial<TaxDeclarationDetails> }) => {
  const {
    fromDate,
    toDate,
    isLumpSumTaxpayer,
    isOccasionalTaxpayer,
    isTaxDeclaredByRepresentative,
    isRevenueConfirmedByAuthority,
    isSelfDeclaredTaxpayer,
    isOperatingAtBorderMarket,
    isConvertedTaxpayer,
    taxPeriod,
    isFirstTime,
    numberOfTaxDeclaration,
    taxpayer,
    storeName,
    bankAccount,
    taxCode,
    businessSector,
    isBusinessChanged,
    businessArea,
    isRented,
    numberOfRegularEmployees,
    dailyOperatingTimeFrom,
    dailyOperatingTimeTo,
    businessAddress,
    hasChangedBusinessAddress,
    residentialAddress,
    taxAuthorizationDocument,
    // isIndividualNotRegisteredForTax,
    // isIndividualWithoutIdInVietnam,
    taxAgentName,
    taxCodeIfNotAvailable,
    taxAgentContractNumber,
    taxAgentContractDate,
    nameOfRepresentativeOrganization,
    taxCodeOfRepresentativeOrganization,
    addressOfRepresentativeOrganization,
    phoneOfRepresentativeOrganization,
    faxOfRepresentativeOrganization,
    emailOfRepresentativeOrganization,
    distributionRevenue,
    constructionRevenue,
    produceRevenue,
    otherRevenue,
    taxPersonName,
    taxPersonSign,
    license,
    signDate,
    dateOfBirth,
    nationality,
    idNumber,
    idIssuedDate,
    idIssuedBy,
    passportNumber,
    passportIssuedDate,
    passportIssuedBy,
    travelDocumentNumber,
    travelDocumentIssuedDate,
    travelDocumentIssuedBy,
    borderIdNumber,
    borderIdIssuedDate,
    borderIdIssuedBy,
    otherIdNumber,
    otherIdIssuedDate,
    otherIdIssuedBy,
    permanentStreet,
    permanentWard,
    permanentCity,
    permanentProvince,
    currentStreet,
    currentWard,
    currentDistrict,
    currentProvince,
    businessRegistrationNumber,
    businessRegistrationDate,
    businessRegistrationAgency,
    businessCapital,
    businessStreet,
    businessWard,
    businessDistrict,
    businessProvince,
    storeStreet,
    storeWard,
    storeDistrict,
    storeProvince,
    phoneNumber,
    faxNumber,
    email,
    specialTaxDeclarations,
    environmentTaxDeclarations,
  } = data || {};

  const {
    periodType,
    selectedMonth,
    selectedQuarter,
    year,
    fromMonth,
    toMonth,
    // occurrenceDate,
    initFromData,
  } = usePeriodStore();

  useEffect(() => {
    if (fromDate && toDate) {
      const object = { text: taxPeriod, fromDate, toDate };
      initFromData(object);
    }
  }, [data, initFromData]);

  return (
    <Document>
      <Page style={styles.body}>
        <View style={styles.container}>
          <View style={styles.box}>
            <View style={styles.flexCenter}>
              <Text style={styles.defautText}>
                Mẫu số: <Text style={styles.boldText}>01/CNKD</Text>
              </Text>
            </View>
            <Text style={styles.defautText}>
              (Ban hành kèm theo Thông tư số 40/2021/TT-BTC ngày 01 tháng 6 năm
              2021 của Bộ trưởng Bộ Tài Chính)
            </Text>
          </View>
        </View>
        <Text style={styles.title}>CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM</Text>
        <Text style={styles.title}>Độc lập - Tự do - Hạnh phúc</Text>
        <Text style={styles.title}>
          TỜ KHAI THUẾ ĐỐI VỚI HỘ KINH DOANH, CÁ NHÂN KINH DOANH
        </Text>
        <Text style={styles.title}>----------</Text>
        <View style={{ gap: 6 }}>
          <View style={styles.flexRow}>
            <View style={styles.checkbox}>
              {isLumpSumTaxpayer && <Text style={styles.check}>&#10003;</Text>}
            </View>
            <Text style={styles.defautText}>
              HKD, CNKD nộp thuế theo phương pháp khoán
            </Text>
          </View>
          <View style={styles.flexRow}>
            <View style={styles.checkbox}>
              {isOccasionalTaxpayer && (
                <Text style={styles.check}>&#10003;</Text>
              )}
            </View>
            <Text style={styles.defautText}>
              CNKD nộp thuế theo từng lần phát sinh
            </Text>
          </View>
          <View style={styles.flexRow}>
            <View style={styles.checkbox}>
              {isTaxDeclaredByRepresentative && (
                <Text style={styles.check}>&#10003;</Text>
              )}
            </View>
            <Text style={styles.defautText}>
              Tổ chức, cá nhân khai thuế thay, nộp thuế thay
            </Text>
          </View>
          <View style={styles.flexRow}>
            <View style={styles.checkbox}>
              {isSelfDeclaredTaxpayer && (
                <Text style={styles.check}>&#10003;</Text>
              )}
            </View>
            <Text style={styles.defautText}>
              HKD, CNKD nộp thuế theo phương pháp kê khai
            </Text>
          </View>
          <View style={styles.flexRow}>
            <View style={styles.checkbox}>
              {isRevenueConfirmedByAuthority && (
                <Text style={styles.check}>&#10003;</Text>
              )}
            </View>
            <Text style={styles.defautText}>
              HKD, CNKD trong lĩnh vực ngành nghề có căn cứ xác định được doanh
              thu
            </Text>
          </View>
          <View style={styles.flexRow}>
            <View style={styles.checkbox}>
              {isConvertedTaxpayer && (
                <Text style={styles.check}>&#10003;</Text>
              )}
            </View>
            <Text style={styles.defautText}>
              Hộ khoán chuyển đổi phương pháp tính thuế
            </Text>
          </View>
          <View style={{ ...styles.flexRow, ...styles.defautText }}>
            <View style={{ ...styles.flexRow, flex: 0.3 }}>
              <Text style={styles.bold}>[01]</Text>
              <Text> Kỳ tính thuế: </Text>
            </View>
            <View style={{ ...styles.flexRow, flex: 0.7 }}>
              {periodType === 'MONTH' && (
                <Text>
                  [01b] Tháng {selectedMonth} Năm {year}
                </Text>
              )}
              {periodType === 'QUARTERLY' && (
                <Text>
                  [01c] Quý {selectedQuarter} Năm {year} (từ tháng {fromMonth}/
                  {year} đến {toMonth}/{year})
                </Text>
              )}
            </View>
          </View>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
            }}
          >
            <View style={{ ...styles.flexRow, flex: 0.3 }}>
              <Text style={styles.bold}>[02]</Text>
              <Text> Lần đầu: </Text>
              <View style={styles.checkbox}>
                {isFirstTime && <Text style={styles.check}>&#10003;</Text>}
              </View>
            </View>
            <View style={{ ...styles.flexRow, flex: 0.7 }}>
              <Text style={styles.bold}>[03]</Text>
              <Text> Bổ sung lần thứ: {numberOfTaxDeclaration || '0'}</Text>
            </View>
          </View>
          <View style={styles.flexRow}>
            <Text style={styles.bold}>[04]</Text>
            <Text> Người nộp thuế: {taxpayer || ''}</Text>
          </View>
          <View style={styles.flexRow}>
            <Text style={styles.bold}>[05]</Text>
            <Text> Tên cửa hàng/thương hiệu: {storeName || ''}</Text>
          </View>
          <View style={styles.flexRow}>
            <Text style={styles.bold}>[06]</Text>
            <Text> Tài khoản ngân hàng: {bankAccount || ''}</Text>
          </View>
          <View style={styles.flexRow}>
            <Text style={styles.bold}>[07]</Text>
            <Text> Mã số thuế: {taxCode || ''}</Text>
          </View>
          <View style={styles.flexRow}>
            <View
              style={{
                ...styles.flexRow,
                flex: 0.75,
                alignItems: 'flex-start',
              }}
            >
              <Text style={styles.bold}>[08]</Text>
              <Text> Ngành nghề kinh doanh: </Text>
              <Text style={{ flex: 1 }}>{businessSector || ''}</Text>
            </View>
            <View style={{ ...styles.flexRow, flex: 0.25, paddingLeft: 30 }}>
              <Text>[08a] Thay đổi thông tin: </Text>
              <View style={styles.checkbox}>
                {isBusinessChanged && (
                  <Text style={styles.check}>&#10003;</Text>
                )}
              </View>
            </View>
          </View>
          <View style={styles.flexRow}>
            <View style={{ ...styles.flexRow, flex: 0.4 }}>
              <Text style={styles.bold}>[09] </Text>
              <Text>Diện tích kinh doanh: {businessArea || 0}</Text>
            </View>
            <View
              style={{
                ...styles.flexRow,
                flex: 0.6,
              }}
            >
              <Text>[09a] Đi thuê: </Text>
              <View style={styles.checkbox}>
                {isRented && <Text style={styles.check}>&#10003;</Text>}
              </View>
            </View>
          </View>
          <View style={styles.flexRow}>
            <Text style={styles.bold}>[10] </Text>
            <Text>
              Số lượng lao động sử dụng thường xuyên:{' '}
              {numberOfRegularEmployees || 0}
            </Text>
          </View>
          <View style={styles.flexRow}>
            <Text style={styles.bold}>[11] </Text>
            <Text>
              Thời gian hoạt động trong ngày từ{' '}
              {dailyOperatingTimeFrom
                ? dayjs(dailyOperatingTimeFrom, 'HH:mm').format('HH:mm')
                : ''}{' '}
              giờ đến{' '}
              {dailyOperatingTimeTo
                ? dayjs(dailyOperatingTimeTo, 'HH:mm').format('HH:mm')
                : ''}{' '}
              giờ
            </Text>
          </View>
          <View style={styles.flexRow}>
            <View style={{ ...styles.flexRow, flex: 0.7 }}>
              <Text style={styles.bold}>[12] </Text>
              <Text style={{ flex: 1 }}>
                Địa chỉ kinh doanh: {businessAddress || ''}
              </Text>
            </View>
            <View style={{ ...styles.flexRow, flex: 0.3 }}>
              <Text>[12a] Thay đổi thông tin: </Text>
              <View style={styles.checkbox}>
                {hasChangedBusinessAddress && (
                  <Text style={styles.check}>&#10003;</Text>
                )}
              </View>
            </View>
          </View>

          <Text>
            [12b] Số nhà, đường phố/xóm/ấp/thôn: {businessStreet || ''}
          </Text>
          <Text>[12c] Phường/Xã/Thị trấn: {businessWard || ''}</Text>
          <Text>
            [12d] Quận/Huyện/Thị xã/ Thành phố thuộc tỉnh:
            {businessDistrict || ''}
          </Text>
          <Text>[12đ] Tỉnh/Thành phố: {businessProvince || ''}</Text>
          <View style={styles.flexRow}>
            <Text>[12e] Kinh doanh tại chợ biên giới: </Text>
            <View style={styles.checkbox}>
              {isOperatingAtBorderMarket && (
                <Text style={styles.check}>&#10003;</Text>
              )}
            </View>
          </View>
          <View style={styles.flexRow}>
            <Text style={styles.bold}>[13] </Text>
            <Text> Địa chỉ cư trú: {residentialAddress || ''}</Text>
          </View>
          <Text>[13a] Số nhà, đường phố/xóm/ấp/thôn: {storeStreet || ''}</Text>
          <Text>[13b] Phường/Xã/Thị trấn: {storeWard || ''}</Text>
          <Text>
            [13c] Quận/Huyện/Thị xã/ Thành phố thuộc tỉnh: {storeDistrict || ''}
          </Text>
          <View style={styles.flexRow}>
            <View style={{ flex: 0.4 }}>
              <Text>[13d] Tỉnh/Thành phố: {storeProvince || ''}</Text>
            </View>
            <View style={{ ...styles.flexRow, flex: 0.4 }}>
              <Text style={styles.bold}>[14] </Text>
              <Text>Điện thoại: {phoneNumber || ''}</Text>
            </View>
          </View>
          <View style={styles.flexRow}>
            <View style={{ ...styles.flexRow, ...styles.flex1 }}>
              <Text style={styles.bold}>[15] </Text>
              <Text> Fax: {faxNumber || ''}</Text>
            </View>
            <View style={{ ...styles.flexRow, ...styles.flex1 }}>
              <Text style={styles.bold}>[16] </Text>
              <Text> Email: {email || ''}</Text>
            </View>
          </View>
          <View style={styles.flexRow}>
            <Text style={styles.bold}>[17] </Text>
            <Text>
              Văn bản ủy quyền khai thuế (nếu có):{' '}
              {taxAuthorizationDocument || ''}
            </Text>
          </View>
          <View style={styles.flexRow}>
            <Text style={styles.bold}>[18] </Text>
            <Text>
              Trường hợp cá nhân kinh doanh chưa đăng ký thuế thì khai thêm các
              thông tin sau:
            </Text>
          </View>
          <View style={styles.flexRow}>
            <View style={{ flex: 3.3333 }}>
              <Text>
                [18a] Ngày sinh:{' '}
                {dateOfBirth ? dayjs(dateOfBirth).format('DD/MM/YYYY') : ''}
              </Text>
            </View>
            <View style={{ flex: 6.6666 }}>
              <Text>[18b] Quốc tịch: {nationality || ''}</Text>
            </View>
          </View>
          <View style={styles.flexRow}>
            <View style={styles.flex1}>
              <Text>[18c] Số CMND/CCCD: {idNumber || ''}</Text>
            </View>
            <View style={styles.flex1}>
              <Text>
                [18c.1] Ngày cấp:{' '}
                {idIssuedDate ? dayjs(idIssuedDate).format('DD/MM/YYYY') : ''}
              </Text>
            </View>
            <View style={styles.flex1}>
              <Text>[18c.2] Nơi cấp: {idIssuedBy || ''}</Text>
            </View>
          </View>
          <View>
            <Text>
              Trường hợp cá nhân kinh doanh thuộc đối tượng không có CMND/CCCD
              tại Việt Nam thì kê khai thông tin tại một trong các thông tin
              sau:
            </Text>
          </View>
          {/* Hộ chiếu */}
          <View style={styles.flexRow}>
            <View style={styles.flex1}>
              <Text>[18d] Số hộ chiếu: {passportNumber || ''}</Text>
            </View>
            <View style={styles.flex1}>
              <Text>
                [18d.1] Ngày cấp:{' '}
                {passportIssuedDate
                  ? dayjs(passportIssuedDate).format('DD/MM/YYYY')
                  : ''}
              </Text>
            </View>
            <View style={styles.flex1}>
              <Text>[18d.2] Nơi cấp: {passportIssuedBy || ''}</Text>
            </View>
          </View>
          {/* Giấy thông hành */}
          <Text>
            [18đ] Số giấy thông hành (đối với thương nhân nước ngoài):{' '}
            {travelDocumentNumber || ''}
          </Text>
          <View style={styles.flexRow}>
            <View style={styles.flex3}>
              <Text>
                [18đ.1] Ngày cấp:{' '}
                {travelDocumentIssuedDate
                  ? dayjs(travelDocumentIssuedDate).format('DD/MM/YYYY')
                  : ''}
              </Text>
            </View>
            <View style={styles.flex6}>
              <Text>[18đ.2] Nơi cấp: {travelDocumentIssuedBy || ''}</Text>
            </View>
          </View>

          {/* CMND biên giới */}
          <Text>
            [18e] Số CMND biên giới (đối với thương nhân nước ngoài):{' '}
            {borderIdNumber || ''}
          </Text>
          <View style={styles.flexRow}>
            <View style={styles.flex3}>
              <Text>
                [18e.1] Ngày cấp:{' '}
                {borderIdIssuedDate
                  ? dayjs(borderIdIssuedDate).format('DD/MM/YYYY')
                  : ''}
              </Text>
            </View>
            <View style={styles.flex6}>
              <Text>[18e.2] Nơi cấp: {borderIdIssuedBy || ''}</Text>
            </View>
          </View>

          {/* Giấy tờ chứng thực cá nhân khác */}
          <View style={styles.flexRow}>
            <View style={styles.flex1}>
              <Text>
                Số Giấy tờ chứng thực cá nhân khác: {otherIdNumber || ''}
              </Text>
            </View>
            <View style={styles.flex1}>
              <Text>
                [18f.1] Ngày cấp:{' '}
                {otherIdIssuedDate
                  ? dayjs(otherIdIssuedDate).format('DD/MM/YYYY')
                  : ''}
              </Text>
            </View>
            <View style={styles.flex1}>
              <Text>[18f.2] Nơi cấp: {otherIdIssuedBy || ''}</Text>
            </View>
          </View>

          {/* Nơi đăng ký thường trú */}
          <Text>[18g] Nơi đăng ký thường trú:</Text>
          <Text>
            [18g.1] Số nhà, đường phố/xóm/ấp/thôn: {permanentStreet || ''}
          </Text>
          <Text>[18g.2] Phường/xã/Thị trấn: {permanentWard || ''}</Text>
          <Text>
            [18g.3] Quận/Huyện/Thị xã/Thành phố thuộc tỉnh:
            {permanentCity || ''}
          </Text>
          <Text>[18g.4] Tỉnh/Thành phố: {permanentProvince || ''}</Text>

          {/* Chỗ ở hiện tại */}
          <Text>[18h] Chỗ ở hiện tại:</Text>
          <Text>
            [18h.1] Số nhà, đường phố/xóm/ấp/thôn: {currentStreet || ''}
          </Text>
          <Text>[18h.2] Phường/xã/Thị trấn: {currentWard || ''}</Text>
          <Text>
            [18h.3] Quận/Huyện/Thị xã/Thành phố thuộc tỉnh:{' '}
            {currentDistrict || ''}
          </Text>
          <Text>[18h.4] Tỉnh/Thành phố: {currentProvince || ''}</Text>

          {/* Đăng ký kinh doanh */}
          <Text>
            [18i] Giấy chứng nhận đăng ký hộ kinh doanh (nếu có): Số:
            {businessRegistrationNumber || ''}
          </Text>
          <View style={styles.flexRow}>
            <View style={styles.flex3}>
              <Text>
                Ngày cấp:{' '}
                {businessRegistrationDate
                  ? dayjs(businessRegistrationDate).format('DD/MM/YYYY')
                  : ''}
              </Text>
            </View>
            <View style={styles.flex3}>
              <Text>
                [18i.2] Cơ quan cấp: {businessRegistrationAgency || ''}
              </Text>
            </View>
          </View>
          <Text>[18k] Vốn kinh doanh (đồng): {businessCapital || ''}</Text>
          <View style={styles.flexRow}>
            <Text style={styles.bold}>[19] </Text>
            <Text> Tên đại lý thuế (nếu có): {taxAgentName || ''}</Text>
          </View>
          <View style={styles.flexRow}>
            <Text style={styles.bold}>[20] </Text>
            <Text> Mã số thuế: {taxCodeIfNotAvailable || ''}</Text>
          </View>
          <View style={styles.flexRow}>
            <Text style={styles.bold}>[21] </Text>
            <View style={{ ...styles.flexRow, gap: 50 }}>
              <Text>
                Hợp đồng đại lý thuế: Số: {taxAgentContractNumber || ''}
              </Text>
              <Text>
                Ngày:{' '}
                {taxAgentContractDate
                  ? dayjs(taxAgentContractDate).format('DD/MM/YYYY')
                  : ''}
              </Text>
            </View>
          </View>
          <View style={styles.flexRow}>
            <Text style={styles.bold}>[22] </Text>
            <Text>
              Tên của tổ chức khai thay (nếu có):
              {nameOfRepresentativeOrganization || ''}
            </Text>
          </View>
          <View style={styles.flexRow}>
            <Text style={styles.bold}>[23] </Text>
            <Text>Mã số thuế: {taxCodeOfRepresentativeOrganization || ''}</Text>
          </View>
          <View style={styles.flexRow}>
            <Text style={styles.bold}>[24] </Text>
            <Text> Địa chỉ: {addressOfRepresentativeOrganization || ''}</Text>
          </View>
          <View style={styles.flexRow}>
            <View style={{ ...styles.flexRow, flex: 1 }}>
              <Text style={styles.bold}>[25] </Text>
              <Text>Điện thoại: {phoneOfRepresentativeOrganization || ''}</Text>
            </View>
            <View style={{ ...styles.flexRow, flex: 1 }}>
              <Text style={styles.bold}>[26] </Text>
              <Text>Fax: {faxOfRepresentativeOrganization || ''}</Text>
            </View>
            <View style={{ ...styles.flexRow, flex: 1 }}>
              <Text style={styles.bold}>[27] </Text>
              <Text>Email: {emailOfRepresentativeOrganization || ''}</Text>
            </View>
          </View>
        </View>
        {/* Table GTGT,TNCN */}
        <View style={{ marginTop: 16 }}>
          <Text style={{ fontWeight: 'bold' }}>
            A. KÊ KHAI THUẾ GIÁ TRỊ GIA TĂNG (GTGT), THUẾ THU NHẬP CÁ NHÂN
            (TNCN)
          </Text>
          <Text style={{ textAlign: 'right' }}>Đơn vị tiền: Đồng Việt Nam</Text>

          {/* Header */}
          <View style={{ flexDirection: 'row' }}>
            <Text style={{ ...styles.cellHeaderCenter, ...styles.cell_w40 }}>
              STT
            </Text>
            <Text style={styles.cellHeaderCenter}>Nhóm ngành nghề</Text>
            <Text style={{ ...styles.cellHeaderCenter, ...styles.cell_w60 }}>
              Mã chỉ tiêu
            </Text>
            <Text style={styles.cellHeaderCenter}>
              Thuế GTGT - Doanh thu (a)
            </Text>
            <Text style={styles.cellHeaderCenter}>Thuế GTGT - Số thuế (b)</Text>
            <Text style={styles.cellHeaderCenter}>
              Thuế TNCN - Doanh thu (a)
            </Text>
            <Text style={styles.cellHeaderCenter}>Thuế TNCN - Số thuế (b)</Text>
          </View>

          {[
            {
              stt: '1',
              name: 'Phân phối, cung cấp hàng hóa',
              code: '[28]',
              revenue: distributionRevenue,
              tax: { gtgt: 0.01, tncn: 0.005 },
            },
            {
              stt: '2',
              name: 'Dịch vụ, xây dựng không bao thầu nguyên vật liệu',
              code: '[29]',
              revenue: constructionRevenue,
              tax: { gtgt: 0.05, tncn: 0.02 },
            },
            {
              stt: '3',
              name: 'Sản xuất, vận tải, dịch vụ có gắn với hàng hóa, xây dựng có bao thầu nguyên vật liệu',
              code: '[30]',
              revenue: produceRevenue,
              tax: { gtgt: 0.03, tncn: 0.015 },
            },
            {
              stt: '4',
              name: 'Hoạt động kinh doanh khác',
              code: '[31]',
              revenue: otherRevenue,
              tax: { gtgt: 0.02, tncn: 0.01 },
            },
          ].map((item) => {
            const revenue = item?.revenue || 0;
            return (
              <View style={{ flexDirection: 'row' }} key={item.stt}>
                <Text style={{ ...styles.cellCenter, ...styles.cell_w40 }}>
                  {item.stt}
                </Text>
                <Text style={{ ...styles.cell, ...styles.textLeft }}>
                  {item.name}
                </Text>
                <Text style={{ ...styles.cellCenter, ...styles.cell_w60 }}>
                  {item.code}
                </Text>
                <Text style={styles.cell}>
                  {item.revenue?.toLocaleString()}
                </Text>
                <Text style={styles.cell}>
                  {Math.round(revenue * item.tax.gtgt).toLocaleString()}
                </Text>
                <Text style={styles.cell}>
                  {item.revenue?.toLocaleString()}
                </Text>
                <Text style={styles.cell}>
                  {Math.round(revenue * item.tax.tncn).toLocaleString()}
                </Text>
              </View>
            );
          })}

          {/* Total */}
          <View style={{ flexDirection: 'row' }}>
            <Text style={{ ...styles.cell, ...styles.cell_w40 }}></Text>
            <Text
              style={{
                ...styles.cell,
                fontWeight: 'bold',
                ...styles.textCenter,
              }}
            >
              Tổng cộng
            </Text>
            <Text style={{ ...styles.cell, ...styles.cell_w60 }}></Text>
            <Text style={styles.cell}>
              {(
                (distributionRevenue || 0) +
                (constructionRevenue || 0) +
                (produceRevenue || 0) +
                (otherRevenue || 0)
              ).toLocaleString()}
            </Text>
            <Text style={styles.cell}>
              {Math.round(
                (distributionRevenue || 0) * 0.01 +
                  (constructionRevenue || 0) * 0.05 +
                  (produceRevenue || 0) * 0.03 +
                  (otherRevenue || 0) * 0.02
              ).toLocaleString()}
            </Text>
            <Text style={styles.cell}>
              {(
                (distributionRevenue || 0) +
                (constructionRevenue || 0) +
                (produceRevenue || 0) +
                (otherRevenue || 0)
              ).toLocaleString()}
            </Text>
            <Text style={styles.cell}>
              {Math.round(
                (distributionRevenue || 0) * 0.005 +
                  (constructionRevenue || 0) * 0.02 +
                  (produceRevenue || 0) * 0.015 +
                  (otherRevenue || 0) * 0.01
              ).toLocaleString()}
            </Text>
          </View>
        </View>

        {/* Table TTDB */}
        <View style={{ marginTop: 16 }}>
          <Text style={{ fontWeight: 'bold' }}>
            B. KÊ KHAI THUẾ TIÊU THỤ ĐẶC BIỆT (TTĐB)
          </Text>
          <Text style={{ textAlign: 'right' }}>Đơn vị tiền: Đồng Việt Nam</Text>

          {/* Hàng tiêu đề 1 */}
          <View style={{ flexDirection: 'row' }}>
            <Text style={{ ...styles.cellHeaderCenter, ...styles.cell_w40 }}>
              STT
            </Text>
            <Text style={styles.cellHeaderCenter}>
              Hàng hóa, dịch vụ chịu thuế TTĐB
            </Text>
            <Text style={{ ...styles.cellHeaderCenter, ...styles.cell_w60 }}>
              Mã chỉ tiêu
            </Text>
            <Text style={styles.cellHeaderCenter}>Đơn vị tính</Text>
            <Text style={styles.cellHeaderCenter}>
              Doanh thu tính thuế TTĐB
            </Text>
            <Text style={styles.cellHeaderCenter}>Thuế suất</Text>
            <Text style={styles.cellHeaderCenter}>Số thuế</Text>
          </View>

          {/* Hàng tiêu đề 2 */}
          <View style={{ flexDirection: 'row' }}>
            <Text style={{ ...styles.cellHeaderCenter, ...styles.cell_w40 }}>
              (1)
            </Text>
            <Text style={styles.cellHeaderCenter}>(2)</Text>
            <Text style={{ ...styles.cellHeaderCenter, ...styles.cell_w60 }}>
              (3)
            </Text>
            <Text style={styles.cellHeaderCenter}>(4)</Text>
            <Text style={styles.cellHeaderCenter}>(5)</Text>
            <Text style={styles.cellHeaderCenter}>(6)</Text>
            <Text style={styles.cellHeaderCenter}>(7) = (5)*(6)</Text>
          </View>

          {/* Dữ liệu */}
          {specialTaxDeclarations?.map((item, index) => (
            <View key={item.id} style={{ flexDirection: 'row' }}>
              <Text style={{ ...styles.cell, ...styles.cell_w40 }}>
                {index + 1}
              </Text>
              <Text style={{ ...styles.cell, ...styles.textLeft }}>
                {item?.name || ''}
              </Text>
              <Text
                style={{
                  ...styles.cell,
                  ...styles.textCenter,
                  ...styles.cell_w60,
                }}
              >
                {item?.code || ''}
              </Text>
              <Text style={{ ...styles.cell, ...styles.textCenter }}>
                {item?.unit || ''}
              </Text>
              <Text style={styles.cell}>
                {item?.revenue ? item?.revenue?.toLocaleString() : ''}
              </Text>
              <Text style={styles.cell}>{item?.tax || 0} %</Text>
              <Text style={styles.cell}>
                {item?.total ? item?.total?.toLocaleString() : 0}
              </Text>
            </View>
          ))}

          {/* Hàng tổng cộng */}
          <View style={{ flexDirection: 'row' }}>
            <Text style={{ ...styles.cell, ...styles.cell_w40 }}></Text>
            <Text
              style={{
                ...styles.cell,
                fontWeight: 'bold',
                ...styles.textCenter,
              }}
            >
              Tổng cộng
            </Text>
            <Text
              style={{
                ...styles.cell,
                ...styles.cellCenter,
                ...styles.cell_w60,
              }}
            >
              [33]
            </Text>
            <Text style={styles.cell}></Text>
            <Text style={styles.cell}></Text>
            <Text style={styles.cell}></Text>
            <Text style={styles.cell}>
              {specialTaxDeclarations
                ?.reduce((sum, item) => sum + item.total, 0)
                .toLocaleString()}
            </Text>
          </View>
        </View>

        {/* Table TNMT */}
        <View style={{ marginTop: 16 }}>
          <Text style={{ fontWeight: 'bold' }}>
            C. KÊ KHAI THUẾ/PHÍ BẢO VỆ MÔI TRƯỜNG HOẶC THUẾ TÀI NGUYÊN
          </Text>
          <Text style={{ textAlign: 'right' }}>Đơn vị tiền: Đồng Việt Nam</Text>

          {/* Tiêu đề 1 */}
          <View style={{ flexDirection: 'row' }}>
            <Text style={{ ...styles.cellHeaderCenter, ...styles.cell_w40 }}>
              STT
            </Text>
            <Text style={styles.cellHeaderCenter}>
              Tài nguyên, hàng hóa, sản phẩm
            </Text>
            <Text style={{ ...styles.cellHeaderCenter, ...styles.cell_w60 }}>
              Mã chỉ tiêu
            </Text>
            <Text style={styles.cellHeaderCenter}>Đơn vị tính</Text>
            <Text style={styles.cellHeaderCenter}>Sản lượng/ Số lượng</Text>
            <Text style={styles.cellHeaderCenter}>
              Giá tính thuế tài nguyên/ mức thuế hoặc phí BVMT
            </Text>
            <Text style={styles.cellHeaderCenter}>Thuế suất</Text>
            <Text style={styles.cellHeaderCenter}>Số thuế</Text>
          </View>

          {/* Tiêu đề 2 */}
          <View style={{ flexDirection: 'row' }}>
            {Array.from({ length: 8 }, (_, i) => (
              <Text
                key={i}
                style={{
                  ...(i === 0
                    ? { ...styles.cellHeaderCenter, ...styles.cell_w40 }
                    : styles.cellHeaderCenter),
                  ...(i === 2 ? { ...styles.cell_w60 } : {}),
                }}
              >
                ({i + 1})
              </Text>
            ))}
          </View>

          {/* Khai thuế tài nguyên */}
          <View style={{ flexDirection: 'row' }}>
            <Text
              style={{
                ...styles.cell,
                ...styles.cell_w40,
                ...styles.textCenter,
              }}
            >
              1
            </Text>
            <Text
              style={{
                ...styles.cell,
                fontWeight: 'bold',
                ...styles.textLeft,
              }}
            >
              Khai thuế tài nguyên
            </Text>
            <Text style={{ ...styles.cell, ...styles.cell_w60 }}></Text>
            <Text style={styles.cell}></Text>
            <Text style={styles.cell}></Text>
            <Text style={styles.cell}></Text>
            <Text style={styles.cell}></Text>
            <Text style={styles.cell}></Text>
          </View>
          {environmentTaxDeclarations
            ?.filter((d) => d.type === 'resource_tax')
            .map((item, index) => (
              <View key={item.id} style={{ flexDirection: 'row' }}>
                <Text
                  style={{
                    ...styles.cell,
                    ...styles.cell_w40,
                    ...styles.textCenter,
                  }}
                >{`1.${index + 1}`}</Text>
                <Text style={{ ...styles.cell, ...styles.textLeft }}>
                  {item.name}
                </Text>
                <Text
                  style={{
                    ...styles.cell,
                    ...styles.textCenter,
                    ...styles.cell_w60,
                  }}
                >
                  {item.code}
                </Text>
                <Text style={{ ...styles.cell, ...styles.textCenter }}>
                  {item?.unit || ''}
                </Text>
                <Text style={{ ...styles.cell, ...styles.textCenter }}>
                  {item.quantity}
                </Text>
                <Text style={styles.cell}>
                  {item.environment.toLocaleString()}
                </Text>
                <Text style={styles.cell}>{item.tax} %</Text>
                <Text style={styles.cell}>{item.total.toLocaleString()}</Text>
              </View>
            ))}

          <View style={{ flexDirection: 'row' }}>
            <Text style={{ ...styles.cell, ...styles.cell_w40 }}></Text>
            <Text
              style={{
                ...styles.cell,
                fontWeight: 'bold',
                ...styles.textCenter,
              }}
            >
              Tổng cộng
            </Text>
            <Text
              style={{
                ...styles.cell,
                ...styles.textCenter,
                ...styles.cell_w60,
              }}
            >
              [34]
            </Text>
            <Text style={styles.cell}></Text>
            <Text style={styles.cell}></Text>
            <Text style={styles.cell}></Text>
            <Text style={styles.cell}></Text>
            <Text style={styles.cell}>
              {environmentTaxDeclarations
                ?.filter((d) => d.type === 'resource_tax')
                .reduce((sum, item) => sum + item.total, 0)
                .toLocaleString()}
            </Text>
          </View>

          {/* Khai thuế BVMT */}
          <View style={{ flexDirection: 'row' }}>
            <Text
              style={{
                ...styles.cell,
                ...styles.cell_w40,
                ...styles.textCenter,
              }}
            >
              2
            </Text>
            <Text
              style={{ ...styles.cell, fontWeight: 'bold', ...styles.textLeft }}
            >
              Khai thuế bảo vệ môi trường
            </Text>
            <Text style={{ ...styles.cell, ...styles.cell_w60 }}></Text>
            <Text style={styles.cell}></Text>
            <Text style={styles.cell}></Text>
            <Text style={styles.cell}></Text>
            <Text style={styles.cell}></Text>
            <Text style={styles.cell}></Text>
          </View>
          {environmentTaxDeclarations
            ?.filter((d) => d.type === 'environment_tax')
            .map((item, index) => (
              <View key={item.id} style={{ flexDirection: 'row' }}>
                <Text
                  style={{
                    ...styles.cell,
                    ...styles.cell_w40,
                    ...styles.textCenter,
                  }}
                >{`2.${index + 1}`}</Text>
                <Text style={{ ...styles.cell, ...styles.textLeft }}>
                  {item.name}
                </Text>
                <Text
                  style={{
                    ...styles.cell,
                    ...styles.cell_w60,
                    ...styles.textCenter,
                  }}
                >
                  {item.code}
                </Text>
                <Text style={{ ...styles.cell, ...styles.textCenter }}>
                  {item?.unit || ''}
                </Text>
                <Text style={styles.cell}>{item.quantity}</Text>
                <Text style={styles.cell}>
                  {item.environment.toLocaleString()}
                </Text>
                <Text style={styles.cell}>{item.tax} %</Text>
                <Text style={styles.cell}>{item.total.toLocaleString()}</Text>
              </View>
            ))}

          <View style={{ flexDirection: 'row' }}>
            <Text style={{ ...styles.cell, ...styles.cell_w40 }}></Text>
            <Text
              style={{
                ...styles.cell,
                fontWeight: 'bold',
                ...styles.textCenter,
              }}
            >
              Tổng cộng
            </Text>
            <Text
              style={{
                ...styles.cell,
                ...styles.textCenter,
                ...styles.cell_w60,
              }}
            >
              [35]
            </Text>
            <Text style={styles.cell}></Text>
            <Text style={styles.cell}></Text>
            <Text style={styles.cell}></Text>
            <Text style={styles.cell}></Text>
            <Text style={styles.cell}>
              {environmentTaxDeclarations
                ?.filter((d) => d.type === 'environment_tax')
                .reduce((sum, item) => sum + item.total, 0)
                .toLocaleString()}
            </Text>
          </View>

          {/* Khai phí BVMT */}
          <View style={{ flexDirection: 'row' }}>
            <Text
              style={{
                ...styles.cell,
                ...styles.cell_w40,
                ...styles.textCenter,
              }}
            >
              3
            </Text>
            <Text
              style={{ ...styles.cell, fontWeight: 'bold', ...styles.textLeft }}
            >
              Khai phí bảo vệ môi trường
            </Text>
            <Text style={{ ...styles.cell, ...styles.cell_w60 }}></Text>
            <Text style={styles.cell}></Text>
            <Text style={styles.cell}></Text>
            <Text style={styles.cell}></Text>
            <Text style={styles.cell}></Text>
            <Text style={styles.cell}></Text>
          </View>
          {/* Khai phí BVMT */}
          {environmentTaxDeclarations
            ?.filter((d) => d.type === 'environment_fee')
            .map((item, index) => (
              <View key={item.id} style={{ flexDirection: 'row' }}>
                <Text
                  style={{
                    ...styles.cell,
                    ...styles.cell_w40,
                    ...styles.textCenter,
                  }}
                >{`3.${index + 1}`}</Text>
                <Text style={{ ...styles.cell, ...styles.textLeft }}>
                  {item.name}
                </Text>
                <Text
                  style={{
                    ...styles.cell,
                    ...styles.textCenter,
                    ...styles.cell_w60,
                  }}
                >
                  {item.code}
                </Text>
                <Text style={{ ...styles.cell, ...styles.textCenter }}>
                  {item?.unit || ''}
                </Text>
                <Text style={styles.cell}>{item.quantity}</Text>
                <Text style={styles.cell}>
                  {item.environment.toLocaleString()}
                </Text>
                <Text style={styles.cell}>{item.tax} %</Text>
                <Text style={styles.cell}>{item.total.toLocaleString()}</Text>
              </View>
            ))}

          <View style={{ flexDirection: 'row' }}>
            <Text style={{ ...styles.cell, ...styles.cell_w40 }}></Text>
            <Text
              style={{
                ...styles.cell,
                fontWeight: 'bold',
                ...styles.textCenter,
              }}
            >
              Tổng cộng
            </Text>
            <Text
              style={{
                ...styles.cell,
                ...styles.textCenter,
                ...styles.cell_w60,
              }}
            >
              [36]
            </Text>
            <Text style={styles.cell}></Text>
            <Text style={styles.cell}></Text>
            <Text style={styles.cell}></Text>
            <Text style={styles.cell}></Text>
            <Text style={styles.cell}>
              {environmentTaxDeclarations
                ?.filter((d) => d.type === 'environment_fee')
                .reduce((sum, item) => sum + item.total, 0)
                .toLocaleString()}
            </Text>
          </View>
        </View>
        <View style={{ gap: 4, marginTop: 4 }}>
          <Text>
            Tôi cam đoan số liệu khai trên là đúng và chịu trách nhiệm trước
            pháp luật về những số liệu đã khai./.
          </Text>
          <View style={{ ...styles.flexRow }}>
            <View style={{ ...styles.flex1, gap: 4 }}>
              <Text style={styles.bold}>NHÂN VIÊN ĐẠI LÝ THUẾ</Text>
              <Text>Họ và tên: {taxPersonName || ''}</Text>
              <Text>Chứng chỉ hành nghề số: {license || ''}</Text>
            </View>
            <View
              style={{
                ...styles.flex1,
                alignItems: 'center',
                textAlign: 'center',
                gap: 4,
              }}
            >
              <Text>
                {signDate ? (
                  <>
                    Ngày {dayjs(signDate).format('DD')} tháng{' '}
                    {dayjs(signDate).format('MM')} Năm{' '}
                    {dayjs(signDate).format('YYYY')}
                  </>
                ) : (
                  'Ngày    tháng    Năm'
                )}
              </Text>
              <Text style={styles.bold}>
                NGƯỜI NỘP THUẾ hoặc {'\n'} ĐẠI DIỆN HỢP PHÁP CỦA NGƯỜI NỘP THUẾ
              </Text>
              <Text>
                (Chữ ký, ghi rõ họ tên; chức vụ và đóng dấu (nếu có)/ Ký điện
                tử)
              </Text>
              <View style={{ width: '100%', height: 50 }} />
              <Text>{taxPersonSign || ''}</Text>
            </View>
          </View>
          <View style={{ gap: 2 }}>
            <Text style={styles.bold}>----------------------------------</Text>
            <Text style={styles.bold}>Ghi chú:</Text>
            <Text>- Chỉ tiêu [01] Kỳ tính thuế được áp dụng như sau:</Text>
            <Text>
              + Chỉ tiêu [01a] chỉ khai đối với HKD, CNKD nộp thuế theo phương
              pháp khoán.
            </Text>
            <Text>
              + Chỉ tiêu [01b] hoặc [01c] chỉ khai đối với HKD, CNKD nộp thuế
              theo phương pháp kê khai hoặc tổ chức, cá nhân khai thuế thay, nộp
              thuế thay khai thuế theo tháng hoặc quý.
            </Text>
            <Text>
              + Chỉ tiêu [01d] khai đối với HKD, CNKD nộp thuế theo từng lần
              phát sinh.
            </Text>
            <Text>
              - Chỉ tiêu [08a] chỉ đánh dấu khi thông tin tại chỉ tiêu [08] có
              thay đổi so với lần khai trước liền kề.
            </Text>
            <Text>
              - Chỉ tiêu [12a] chỉ đánh dấu khi thông tin tại chỉ tiêu [12b],
              [12c], [12d], [12đ] có thay đổi so với lần khai trước liền kề.
            </Text>
            <Text>
              - Tại chỉ tiêu doanh thu, sản lượng: Nếu là Hộ khoán thì kê khai
              doanh thu, sản lượng dự kiến trung bình 1 tháng trong năm; Nếu là
              cá nhân kinh doanh nộp thuế theo từng lần phát sinh thì kê khai
              doanh thu, sản lượng phát sinh theo từng lần phát sinh. Nếu là
              HKD, CNKD nộp thuế theo phương pháp kê khai hoặc tổ chức khai thuế
              thay, nộp thuế thay thì kê khai doanh thu, sản lượng theo tháng
              hoặc theo quý tương ứng với kỳ tháng hoặc quý.
            </Text>
            <Text>
              - HKD, CNKD theo hình thức hợp tác kinh doanh với tổ chức thì tổ
              chức khai thay kèm theo Tờ khai 01/CNKD Phụ lục Bảng kê chi tiết
              hộ kinh doanh, cá nhân kinh doanh theo mẫu 01-1/BK-CNKD và không
              phải khai các chỉ tiêu từ [04] đến [18].
            </Text>
            <Text>
              - Hộ kinh doanh, cá nhân kinh doanh nộp thuế theo phương pháp kê
              khai thì cá nhân khai kèm theo tờ khai 01/CNKD Phụ lục bảng kê
              hoạt động kinh doanh trong kỳ của hộ kinh doanh, cá nhân kinh
              doanh theo mẫu 01-2/BK-HĐKD trừ trường hợp HKD, CNKD trong lĩnh
              vực ngành nghề có căn cứ xác định được doanh thu theo xác nhận của
              cơ quan chức năng.
            </Text>
            <Text>
              - Phần C chỉ áp dụng đối với cá nhân được cấp phép khai thác tài
              nguyên khoáng sản
            </Text>
          </View>
        </View>
      </Page>
    </Document>
  );
};

const styles = StyleSheet.create({
  body: {
    paddingTop: 35,
    paddingBottom: 65,
    paddingHorizontal: 35,
    fontFamily: 'SourceSansPro',
    fontSize: 10,
  },
  container: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginBottom: 10,
  },
  box: {
    border: '1pt solid black',
    padding: 8,
    maxWidth: 160,
    textAlign: 'center',
  },
  boldText: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  textCenter: {
    textAlign: 'center',
  },
  defautText: {
    fontSize: 10,
  },
  flexCenter: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 12,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 5,
  },
  checkbox: {
    border: '1pt solid #000',
    width: 12,
    height: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 4,
    position: 'relative',
  },
  flexRow: {
    flexDirection: 'row',
    // alignItems: 'center',
  },
  bold: {
    fontWeight: 'bold',
  },
  check: {
    fontSize: 10,
    zIndex: 20,
    position: 'absolute',
    top: -2,
    left: 2,
  },
  flex1: {
    flex: 1,
  },
  flex3: {
    flex: 0.3333,
  },
  flex6: {
    flex: 0.6666,
  },
  cellHeader: {
    border: '0.5px solid #555',
    padding: 4,
    flex: 1,
    fontWeight: 'bold',
  },
  cellHeaderCenter: {
    border: '0.5px solid #555',
    padding: 4,
    flex: 1,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  cellCenter: {
    border: '0.5px solid #555',
    padding: 4,
    flex: 1,
    textAlign: 'center',
  },
  cell: {
    border: '0.5px solid #555',
    padding: 4,
    flex: 1,
    textAlign: 'right',
  },
  cell_w40: {
    flex: undefined,
    width: 40,
  },
  cell_w60: {
    flex: undefined,
    width: 60,
  },
  textLeft: {
    textAlign: 'left',
  },
});

export default TaxPdfTemplate;
