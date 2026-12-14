#include <iostream>
#include <ctime>
#include <chrono>
#include <cstdlib>
using namespace std::chrono;
using namespace std;
void deleteMatrix(int** matrix, int n)
{
    for (int i = 0; i < n; i++)
    {
        delete[] matrix[i];
    }

    delete[] matrix;
}

void addmatrices(int** a, int** b, int** c, int n)
{
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++)
            c[i][j] = a[i][j] + b[i][j];
}

void subtractmatrices(int** a, int** b, int** c, int n)
{
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++)
            c[i][j] = a[i][j] - b[i][j];
}void classicalgorithm(int** a, int** b, int** c, int n)
{
    for (int i = 0; i < n; i++)
    {
        for (int j = 0; j < n; j++)
        {
            c[i][j] = 0;

            for (int k = 0; k < n; k++)
            {
                c[i][j] += a[i][k] * b[k][j];
            }
        }
    }
}

void strassen(int** a, int** b, int** c, int n)
{
    if (n == 1)
    {
        c[0][0] = a[0][0] * b[0][0];
        return;
    }
    int x = n / 2;

    int** a11 = new int* [x];
    int** a12 = new int* [x];
    int** a21 = new int* [x];
    int** a22 = new int* [x];

    int** b11 = new int* [x];
    int** b12 = new int* [x];
    int** b21 = new int* [x];
    int** b22 = new int* [x];
    int** temp1 = new int* [x];
    int** temp2 = new int* [x];
    int** P1 = new int* [x];
    int** P2 = new int* [x];
    int** P3 = new int* [x];
    int** P4 = new int* [x];
    int** P5 = new int* [x];
    int** P6 = new int* [x];
    int** P7 = new int* [x];

    for (int i = 0; i < x; i++)
    {
        a11[i] = new int[x];
        a12[i] = new int[x];
        a21[i] = new int[x];
        a22[i] = new int[x];
        temp1[i] = new int[x];
        temp2[i] = new int[x];
        b11[i] = new int[x];
        b12[i] = new int[x];
        b21[i] = new int[x];
        b22[i] = new int[x];
        P1[i] = new int[x];
        P2[i] = new int[x];
        P3[i] = new int[x];
        P4[i] = new int[x];
        P5[i] = new int[x];
        P6[i] = new int[x];
        P7[i] = new int[x];
    }

    for (int i = 0; i < x; i++)
    {
        for (int j = 0; j < x; j++)
        {
            a11[i][j] = a[i][j];
            a12[i][j] = a[i][j + x];
            a21[i][j] = a[i + x][j];
            a22[i][j] = a[i + x][j + x];

            b11[i][j] = b[i][j];
            b12[i][j] = b[i][j + x];
            b21[i][j] = b[i + x][j];
            b22[i][j] = b[i + x][j + x];
        }
    }// P1 = A11 * (B12 - B22)
    subtractmatrices(b12, b22, temp1, x);
    strassen(a11, temp1, P1, x);

    // P2 = (A11 + A12) * B22
    addmatrices(a11, a12, temp1, x);
    strassen(temp1, b22, P2, x);

    // P3 = (A21 + A22) * B11
    addmatrices(a21, a22, temp1, x);
    strassen(temp1, b11, P3, x);

    // P4 = A22 * (B21 - B11)
    subtractmatrices(b21, b11, temp1, x);
    strassen(a22, temp1, P4, x);

    // P5 = (A11 + A22) * (B11 + B22)
    addmatrices(a11, a22, temp1, x);
    addmatrices(b11, b22, temp2, x);
    strassen(temp1, temp2, P5, x);

    // P6 = (A12 - A22) * (B21 + B22)
    subtractmatrices(a12, a22, temp1, x);
    addmatrices(b21, b22, temp2, x);
    strassen(temp1, temp2, P6, x);

    // P7 = (A11 - A21) * (B11 + B12)
    subtractmatrices(a11, a21, temp1, x);
    addmatrices(b11, b12, temp2, x);
    strassen(temp1, temp2, P7, x);


    for (int i = 0;i < x;i++) {
        for (int j = 0;j < x;j++) {
            c[i][j] = P5[i][j] + P4[i][j] - P2[i][j] + P6[i][j];
            c[i][j + x] = P1[i][j] + P2[i][j];
            c[i + x][j] = P3[i][j] + P4[i][j];
            c[i + x][j + x] = P5[i][j] + P1[i][j] - P3[i][j] - P7[i][j];
        }
    }
    deleteMatrix(a11, x);
    deleteMatrix(a12, x);
    deleteMatrix(a21, x);
    deleteMatrix(a22, x);

    deleteMatrix(b11, x);
    deleteMatrix(b12, x);
    deleteMatrix(b21, x);
    deleteMatrix(b22, x);

    deleteMatrix(temp1, x);
    deleteMatrix(temp2, x);
    deleteMatrix(P1, x);
    deleteMatrix(P2, x);
    deleteMatrix(P3, x);
    deleteMatrix(P4, x);
    deleteMatrix(P5, x);
    deleteMatrix(P6, x);
    deleteMatrix(P7, x);
}



int main()
{
    srand(time(0));
    int n;
    cin >> n;

    int** a;
    int** b;
    int** c;
    int** strassenResult;

    a = new int* [n];
    b = new int* [n];
    c = new int* [n];
    strassenResult = new int* [n];

    for (int i = 0; i < n; i++)
    {
        a[i] = new int[n];
        b[i] = new int[n];
        c[i] = new int[n];
        strassenResult[i] = new int[n];
    }

    for (int i = 0; i < n; i++)
    {
        for (int j = 0; j < n; j++)
        {
            a[i][j] = rand() % 10;
            b[i][j] = rand() % 10;
        }
    }

    auto start1 = high_resolution_clock::now();

    classicalgorithm(a, b, c, n);

    auto stop1 = high_resolution_clock::now();

    auto duration1 =
        duration_cast<microseconds>(stop1 - start1);

    auto start2 = high_resolution_clock::now();

    strassen(a, b, strassenResult, n);

    auto stop2 = high_resolution_clock::now();

    auto duration2 =
        duration_cast<microseconds>(stop2 - start2);

    cout << "Time for non-recursive algorithm: "
        << duration1.count()
        << " microseconds" << endl;

    cout << "Time for Strassen algorithm: "
        << duration2.count()
        << " microseconds" << endl;
    for (int i = 0; i < n; i++)
    {
        delete[] a[i];
        delete[] b[i];
        delete[] c[i];
        delete[] strassenResult[i];
    }

    delete[] a;
    delete[] b;
    delete[] c;
    delete[] strassenResult;

    return 0;


}