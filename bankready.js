// Ждем полной загрузки DOM
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM загружен!');
    
    // ПРИНУДИТЕЛЬНО скрываем все формы при загрузке
    var signForm = document.getElementById('sign_form');
    var loginForm = document.getElementById('login_form');
    var main = document.getElementById('main');
    
    if (signForm) {
        signForm.style.display = 'none';
        console.log('sign_form скрыта');
    }
    if (loginForm) {
        loginForm.style.display = 'none';
        console.log('login_form скрыта');
    }
    if (main) {
        main.style.display = 'none';
        console.log('main скрыт');
    }

    // Загружаем пользователей из localStorage
    var users = JSON.parse(localStorage.getItem('users')) || {};

    // Показать форму входа
    var loginBtn = document.getElementById('login');
    if (loginBtn) {
        loginBtn.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('LOGIN нажат - показываем форму входа');
            var loginForm = document.getElementById('login_form');
            var signForm = document.getElementById('sign_form');
            var main = document.getElementById('main');
            
            // Скрываем все
            if (signForm) signForm.style.display = 'none';
            if (main) main.style.display = 'none';
            // Показываем форму входа
            if (loginForm) loginForm.style.display = 'block';
            
            console.log('login_form display:', loginForm ? loginForm.style.display : 'not found');
        });
    } else {
        console.error('Кнопка login не найдена!');
    }

    // Показать форму регистрации
    var signupBtn = document.getElementById('signup');
    if (signupBtn) {
        signupBtn.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('SIGN UP нажат - показываем форму регистрации');
            var loginForm = document.getElementById('login_form');
            var signForm = document.getElementById('sign_form');
            var main = document.getElementById('main');
            
            // Скрываем все
            if (loginForm) loginForm.style.display = 'none';
            if (main) main.style.display = 'none';
            // Показываем форму регистрации
            if (signForm) signForm.style.display = 'block';
            
            console.log('sign_form display:', signForm ? signForm.style.display : 'not found');
        });
    } else {
        console.error('Кнопка signup не найдена!');
    }

    // РЕГИСТРАЦИЯ
    var signButton = document.getElementById('sign_button');
    if (signButton) {
        signButton.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('SIGN UP кнопка нажата');
            var firstName = document.getElementById('first_name').value.trim();
            var lastName = document.getElementById('last_name').value.trim();
            var phone = document.getElementById('phone_number').value.trim();
            var passport = document.getElementById('passport_number').value.trim();
            var password = document.getElementById('signup_password').value.trim();
            var repass = document.getElementById('signup_repass').value.trim();

            if (!firstName || !lastName || !phone || !passport || !password || !repass) {
                alert('Please fill in all fields!');
                return;
            }

            if (password !== repass) {
                alert('Passwords do not match!');
                return;
            }

            if (users[passport]) {
                alert('User with this passport already exists!');
                return;
            }

            // Создаем пользователя
            users[passport] = {
                firstName: firstName,
                lastName: lastName,
                phone: phone,
                passport: passport,
                password: password,
                balance: 0,
                deposit: 0,
                withdraw: 0,
                transfer: 0
            };

            localStorage.setItem('users', JSON.stringify(users));
            alert('Registration successful!');
            
            // Показываем форму входа
            document.getElementById('sign_form').style.display = 'none';
            document.getElementById('login_form').style.display = 'block';
            document.getElementById('main').style.display = 'none';
            
            console.log('После регистрации - показана форма входа');
        });
    } else {
        console.error('Кнопка sign_button не найдена!');
    }

    // ВХОД
    var logButton = document.getElementById('log_button');
    if (logButton) {
        logButton.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('LOGIN кнопка нажата');
            var passport = document.getElementById('username').value.trim();
            var password = document.getElementById('login_password').value.trim();

            if (!passport || !password) {
                alert('Please enter username and password!');
                return;
            }

            var user = users[passport];
            if (!user) {
                alert('User not found! Please sign up first.');
                return;
            }

            if (user.password !== password) {
                alert('Wrong password!');
                return;
            }

            // Вход успешен - показываем главную страницу
            document.getElementById('login_form').style.display = 'none';
            document.getElementById('sign_form').style.display = 'none';
            document.getElementById('main').style.display = 'block';
            
            document.getElementById('user-name').textContent = user.firstName + ' ' + user.lastName;
            document.getElementById('blnc-amount').textContent = user.balance.toFixed(2);
            document.getElementById('dep-amount').textContent = user.deposit.toFixed(2);
            document.getElementById('wth-amount').textContent = user.withdraw.toFixed(2);
            document.getElementById('trf-amount').textContent = user.transfer.toFixed(2);
            
            console.log('Вход выполнен, показана главная страница');
        });
    } else {
        console.error('Кнопка log_button не найдена!');
    }

    // ДЕПОЗИТ
    var depositBtn = document.getElementById('deposit-btn');
    if (depositBtn) {
        depositBtn.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('DEPOSIT нажат');
            var amount = parseFloat(document.getElementById('input-deposit').value);
            
            if (isNaN(amount) || amount <= 0) {
                alert('Please enter a valid amount!');
                return;
            }
            
            var balance = parseFloat(document.getElementById('blnc-amount').textContent);
            var deposit = parseFloat(document.getElementById('dep-amount').textContent);
            
            balance += amount;
            deposit += amount;
            
            document.getElementById('blnc-amount').textContent = balance.toFixed(2);
            document.getElementById('dep-amount').textContent = deposit.toFixed(2);
            document.getElementById('input-deposit').value = '';
            
            updateUserData();
            console.log('Депозит выполнен: +$' + amount);
        });
    } else {
        console.error('Кнопка deposit-btn не найдена!');
    }

    // ВЫВОД
    var withdrawBtn = document.getElementById('withdraw-btn');
    if (withdrawBtn) {
        withdrawBtn.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('WITHDRAW нажат');
            var amount = parseFloat(document.getElementById('input-withdraw').value);
            
            if (isNaN(amount) || amount <= 0) {
                alert('Please enter a valid amount!');
                return;
            }
            
            var balance = parseFloat(document.getElementById('blnc-amount').textContent);
            
            if (amount > balance) {
                alert('Insufficient balance!');
                return;
            }
            
            var withdraw = parseFloat(document.getElementById('wth-amount').textContent);
            
            balance -= amount;
            withdraw += amount;
            
            document.getElementById('blnc-amount').textContent = balance.toFixed(2);
            document.getElementById('wth-amount').textContent = withdraw.toFixed(2);
            document.getElementById('input-withdraw').value = '';
            
            updateUserData();
            console.log('Вывод выполнен: -$' + amount);
        });
    } else {
        console.error('Кнопка withdraw-btn не найдена!');
    }

    // ПЕРЕВОД
    var transferBtn = document.getElementById('transfer-btn');
    if (transferBtn) {
        transferBtn.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('TRANSFER нажат');
            var amount = parseFloat(document.getElementById('input-transfer').value);
            var recipientPassport = document.getElementById('recipient-passport').value.trim();
            
            if (isNaN(amount) || amount <= 0) {
                alert('Please enter a valid amount!');
                return;
            }
            
            if (!recipientPassport) {
                alert('Please enter recipient\'s passport number!');
                return;
            }
            
            var balance = parseFloat(document.getElementById('blnc-amount').textContent);
            
            if (amount > balance) {
                alert('Insufficient balance!');
                return;
            }
            
            var recipient = users[recipientPassport];
            if (!recipient) {
                alert('Recipient not found!');
                return;
            }
            
            // Проверяем, что не переводим себе
            var currentUser = getCurrentUser();
            if (currentUser && recipientPassport === currentUser.passport) {
                alert('You cannot transfer to yourself!');
                return;
            }
            
            var transfer = parseFloat(document.getElementById('trf-amount').textContent);
            
            // Обновляем баланс отправителя
            balance -= amount;
            transfer += amount;
            
            document.getElementById('blnc-amount').textContent = balance.toFixed(2);
            document.getElementById('trf-amount').textContent = transfer.toFixed(2);
            
            // Обновляем баланс получателя
            recipient.balance += amount;
            recipient.transfer += amount;
            
            localStorage.setItem('users', JSON.stringify(users));
            updateUserData();
            
            alert('Transfer of $' + amount.toFixed(2) + ' to ' + recipient.firstName + ' ' + recipient.lastName + ' successful!');
            
            document.getElementById('input-transfer').value = '';
            document.getElementById('recipient-passport').value = '';
            
            console.log('Перевод выполнен: -$' + amount + ' получателю ' + recipientPassport);
        });
    } else {
        console.error('Кнопка transfer-btn не найдена!');
    }

    // Получить текущего пользователя
    function getCurrentUser() {
        var userName = document.getElementById('user-name').textContent;
        var nameParts = userName.split(' ');
        var firstName = nameParts[0];
        var lastName = nameParts[1] || '';
        
        for (var key in users) {
            if (users[key].firstName === firstName && users[key].lastName === lastName) {
                return users[key];
            }
        }
        return null;
    }

    // Обновить данные пользователя в localStorage
    function updateUserData() {
        var currentUser = getCurrentUser();
        if (currentUser) {
            currentUser.balance = parseFloat(document.getElementById('blnc-amount').textContent);
            currentUser.deposit = parseFloat(document.getElementById('dep-amount').textContent);
            currentUser.withdraw = parseFloat(document.getElementById('wth-amount').textContent);
            currentUser.transfer = parseFloat(document.getElementById('trf-amount').textContent);
            localStorage.setItem('users', JSON.stringify(users));
            console.log('Данные пользователя обновлены в localStorage');
        }
    }

    console.log('Bank app loaded successfully!');
    console.log('Найдены кнопки:', {
        login: !!document.getElementById('login'),
        signup: !!document.getElementById('signup'),
        sign_button: !!document.getElementById('sign_button'),
        log_button: !!document.getElementById('log_button'),
        'deposit-btn': !!document.getElementById('deposit-btn'),
        'withdraw-btn': !!document.getElementById('withdraw-btn'),
        'transfer-btn': !!document.getElementById('transfer-btn')
    });
});