describe('หน้าสมัครสมาชิก', () => {

  beforeEach(() => {
    cy.intercept({ resourceType: /xhr|fetch/ }, (req) => {
      if (req.url.includes('stripe') || req.url.includes('deploy_status')) {
        req.log = false
      }
    })
  })



  const webURl = "http://52.62.39.6/login"

  it('TC-REG-1.1  ตรวจสอบว่าผู้ใช้สามารถสมัครสมาชิกได้ด้วยข้อมูลที่ถูกต้อง', () => {
    cy.visit(webURl)
    cy.get('.register-link').click()
    cy.url().should('include', '/register')
    cy.get('#user_name').type('test1')
    cy.get('#user_email').type('test1@gmail.com')
    cy.get('#user_phone').type('0812345678')
    cy.get('#user_password').type('123456')
    cy.get('#confirmPassword').type('123456')
    cy.get('.register-submit-btn').click()
    cy.contains('สมัครสมาชิกสำเร็จ').should('be.visible')
    cy.url().should('include', '/login')
  })


  it.only('TC-REG-1.3  ตรวจสอบว่าไม่สามารถสมัครสมาชิกได้ด้วยรหัสผ่านที่ไม่ตรงกัน', () => {
    cy.visit(webURl)
    cy.get('.register-link').click()
    cy.url().should('include', '/register')
    cy.get('#user_name').type('test1')
    cy.get('#user_email').type('test1@gmail.com')
    cy.get('#user_password').type('123456')
    cy.get('#confirmPassword').type('123456')
    cy.get('.register-submit-btn').click()
    cy.contains('กรอกข้อมูลให้ครบ').should('be.visible')
    cy.url().should('include', '/register')
  })

  it('TC-REG-1.14  ตรวจสอบว่าไม่สามารถสมัครสมาชิกได้ด้วยอีเมลที่มีอยู่แล้ว', () => {
    cy.visit(webURl)
    cy.get('.register-link').click()
    cy.url().should('include', '/register')
    cy.get('#user_name').type('test1')
    cy.get('#user_email').type('test1@gmail.com')
    cy.get('#user_phone').type('0812345678')
    cy.get('#user_password').type('123456')
    cy.get('#confirmPassword').type('123456')
    cy.get('.register-submit-btn').click()
    cy.contains('Email already registered').should('be.visible')
    cy.url().should('include', '/register')
  })



})