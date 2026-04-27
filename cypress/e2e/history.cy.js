describe('TC-HIS: ระบบตรวจสอบประวัติการจอง', () => {
  const loginUrl = "http://52.62.39.6/login"


  beforeEach(() => {
    Cypress.on('uncaught:exception', (err, runnable) => {
      return false
    })

    cy.visit(loginUrl)
    cy.get('#user_email').type('bbnpopatomza@gmail.com')
    cy.get('#user_password').type('123456')
    cy.get('.login-submit-btn').click()
    cy.get(':nth-child(3) > .MuiButtonBase-root > .MuiListItemText-root > .MuiTypography-root').click()
  })

  it('TC-HIS-1.1 ตรวจสอบว่าสามารถแสดงข้อมูลประวัติการจองได้ถูกต้องโดยเรียงจากวันที่จองล่าสุดไปเก่าสุด', () => {
    cy.get('.MuiTableBody-root > tr > :nth-child(2)').then(($dates) => {
      if ($dates.length > 1) {
        const parseThaiDate = (text) => {
          const [datePart, timePart] = text.split(' ');
          const [d, m, y] = datePart.split('/');
          const [hh, mm] = timePart.split(':');
          return new Date(2000 + parseInt(y), parseInt(m) - 1, parseInt(d), parseInt(hh), parseInt(mm)).getTime();
        };

        const time1 = parseThaiDate($dates.eq(0).text().trim());
        const time2 = parseThaiDate($dates.eq(1).text().trim());

        expect(time1).to.be.at.least(time2, 'ข้อมูลควรเรียงจากใหม่ไปเก่า');
      }
    })
  })

  it('TC-HIS-1.2 ตรวจสอบสามารถค้นหาด้วยจากวันที่', () => {
    const fromDate = '2026-04-20'
    // ใช้ Selector ตามที่คุณอัปเดตล่าสุด
    cy.get('#_r_d_').clear().type(fromDate)
    cy.get('.btn-search').click({ force: true })
    cy.wait(2000)
    cy.get('.MuiTableBody-root > tr > :nth-child(2)').each(($el) => {
      const text = $el.text().trim();
      const [datePart] = text.split(' ');
      const [d, m, y] = datePart.split('/');
      const rowDate = new Date(2000 + parseInt(y) - 43, parseInt(m) - 1, parseInt(d));
      expect(rowDate.getTime()).to.be.at.least(new Date(fromDate).getTime());
    })
  })

  it.only('TC-HIS-1.3 ตรวจสอบสามารถค้นหาด้วยถึงวันที่', () => {
    const fromDate = '2026-04-20'
    // ใช้ Selector ตามที่คุณอัปเดตล่าสุด
    cy.get('#_r_e_').clear().type(fromDate)
    cy.get('.btn-search').click({ force: true })
    cy.wait(4000)
    cy.get('.MuiTableBody-root > tr > :nth-child(2)').each(($el) => {
      const text = $el.text().trim();
      const [datePart] = text.split(' ');
      const [d, m, y] = datePart.split('/');
      const rowDate = new Date(2000 + parseInt(y) - 43, parseInt(m) - 1, parseInt(d));
      expect(rowDate.getTime()).to.be.at.most(new Date(fromDate).getTime());
    })
  })

})