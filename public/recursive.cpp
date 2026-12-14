
#include <iostream>
using namespace std;

int rev = 0;

int reverse(int n) {
    if (n == 0)
        return rev;

    rev = (rev * 10) + (n % 10);
    return reverse(n / 10);
}

void convert(int n) {
    if (n == 0)
        return;

    convert(n / 8);
    cout << (n % 8);
}

void print(int n) {
    if (n == 0)
        return;

    print(n / 10);
    cout << (n % 10) << endl;
}

bool ispalindrome(int n) {
    rev = 0;                
    if (n == reverse(n)) {
        return true;
    }
    else {
        return false;
    }
}

int main() {
    int n;
    cin >> n;

    rev = 0;   
    cout << "reverse value  " << reverse(n) << endl;

    cout << "value in octal numbering system ";
    if (n == 0)
        cout << 0;
    else
        convert(n);
    cout << endl;

    if (ispalindrome(n)) {
        cout << " is palindrome" << endl;
    }
    else {
        cout << " is not palindrome" << endl;
    }

    if (n == 0)
        cout << 0 << endl;
    else
        print(n);

    return 0;
}