

describe('หน้าLogin', () => {

  beforeEach(() => {
    cy.intercept({ resourceType: /xhr|fetch/ }, (req) => {
      if (req.url.includes('stripe') || req.url.includes('deploy_status')) {
        req.log = false
      }
    })
  })

  const webURl = "http://52.62.39.6/login"
  it('TC-LOG-1.1  ตรวจสอบว่าสามารถเข้าสู่ระบบด้วยอีเมลและรหัสผ่านที่ถูกต้องได้', () => {
    cy.visit(webURl)
    cy.get('#user_email').type('bbnpopatomza@gmail.com')
    cy.get('#user_password').type('123456')
    cy.get('.login-submit-btn').click()
    cy.url().should('include', '/booking')
  })

  it('TC-LOG-1.2  ตรวจสอบว่าไม่สามารถเข้าสู่ระบบด้วยอีเมลไม่มีในระบบ', () => {
    cy.visit(webURl)
    cy.get('#user_email').type('bbnpopatomza123@gmail.com')
    cy.get('#user_password').type('123456')
    cy.get('.login-submit-btn').click()
    cy.contains('อีเมลหรือรหัสผ่านผิด').should('be.visible')
    cy.url().should('include', '/login')
  })


  it('TC-LOG-1.3  ตรวจสอบว่าไม่สามารถเข้าสู่ระบบรหัสผ่านไม่ถูกต้อง', () => {
    cy.visit(webURl)
    cy.get('#user_email').type('bbnpopatomza@gmail.com')
    cy.get('#user_password').type('12345622')
    cy.get('.login-submit-btn').click()
    cy.contains('อีเมลหรือรหัสผ่านผิด').should('be.visible')
    cy.url().should('include', '/login')
  })

  it('TC-LOG-2.1  ตรวจสอบว่าผู้ใช้สามารถเข้าสู่หน้าลืมรหัสผ่านได้', () => {
    cy.visit(webURl)
    cy.get('.forgot-password-link').click()
    cy.url().should('include', '/forgot-password')
  })

  it('TC-LOG-3.1 ตรวจสอบว่าผู้ใช้สามารถเข้าสู่หน้าสมัครสมาชิกได้', () => {
    cy.visit(webURl)
    cy.get('.register-link').click()
    cy.url().should('include', '/register')
  })

})