#include <iostream>
using namespace std;

template <typename E>
class node {
public:
    E elem;
    node<E>* next;
    node() { next = nullptr; }
};

template <typename E>
class SLL {
private:
    node<E>* head;

    // IMPORTANT: prevent shallow copy -> double delete
    SLL(const SLL&) = delete;
    SLL& operator=(const SLL&) = delete;

public:
    SLL() {
        head = nullptr;
    }

    // build list from array in SAME order (tail insertion)
    SLL(E A[], int size) {
        head = nullptr;

        for (int i = 0; i < size; i++) {
            node<E>* p = new node<E>;
            p->elem = A[i];
            p->next = nullptr;

            if (head == nullptr) {
                head = p;
            }
            else {
                node<E>* t = head;
                while (t->next) {
                    t = t->next;
                }
                t->next = p;
            }
        }
    }

    ~SLL() {
        node<E>* t = head;
        while (t) {
            node<E>* temp = t;
            t = t->next;
            delete temp;
        }
        head = nullptr;
    }

    bool empty() const {
        return head == nullptr;
    }

  
    E front() const {
        return head->elem    }

    void addlast(E e) {
        node<E>* p = new node<E>;
        p->elem = e;
        p->next = nullptr;

        if (head == nullptr) {
            head = p;
        }
        else {
            node<E>* t = head;
            while (t->next) {
                t = t->next;
            }
            t->next = p;
        }
    }

    void removeLast() {
        if (head == nullptr) return;

        node<E>* prev = nullptr;
        node<E>* curr = head;

        while (curr->next) {
            prev = curr;
            curr = curr->next;
        }

       
        if (prev == nullptr) {
           
            delete head;
            head = nullptr;
        }
        else {
            prev->next = nullptr;
            delete curr;
        }
    }

    
    void insertBefore(E e1, E e2) {
        if (head == nullptr) return;

        node<E>* o = new node<E>;
        o->elem = e1;
        o->next = nullptr;

        node<E>* prev = nullptr;
        node<E>* curr = head;

        while (curr && curr->elem != e2) {
            prev = curr;
            curr = curr->next;
        }

        if (curr == nullptr) {
           
            delete o;
            return;
        }

       
        if (prev == nullptr) {
            o->next = head;
            head = o;
        }
        else {
            o->next = curr;
            prev->next = o;
        }
    }

    bool exists(E e) const {
        node<E>* t = head;
        while (t && t->elem != e) {
            t = t->next;
        }
        return (t != nullptr);
    }

    
    void remove(E e) {
        node<E>* prev = nullptr;
        node<E>* curr = head;

        while (curr) {
            if (curr->elem == e) {
                node<E>* temp = curr;

                if (prev == nullptr) {
                   
                    head = curr->next;
                    curr = head;
                }
                else {
                 
                    prev->next = curr->next;
                    curr = prev->next;
                }

                delete temp;
            }
            else {
                prev = curr;
                curr = curr->next;
            }
        }
    }

   
    void sort() {
        if (head == nullptr || head->next == nullptr) return;

        for (node<E>* p = head; p; p = p->next) {
            for (node<E>* q = p->next; q; q = q->next) {
                if (p->elem > q->elem) {
                    E temp = p->elem;
                    p->elem = q->elem;
                    q->elem = temp;
                }
            }
        }
    }

    void print() const {
        node<E>* t = head;
        while (t) {
            cout << t->elem << endl;
            t = t->next;
        }
    }

    bool isEqual(const SLL<E>& Other) const {
        node<E>* t1 = head;
        node<E>* t2 = Other.head;

        while (t1 && t2 && t1->elem == t2->elem) {
            t1 = t1->next;
            t2 = t2->next;
        }

        if (t1 == nullptr && t2 == nullptr)
            return true;
        else
            return false;
    }

    E* SLLToArray() const {
        int n = 0;
        node<E>* t = head;
        while (t) {
            n++;
            t = t->next;
        }

        E* A = new E[n];

        int i = 0;
        t = head;
        while (t) {
            A[i] = t->elem;
            i++;
            t = t->next;
        }

        return A;
    }
};

int main() {
    int K[5] = { 5, 8, 4, 1, 9 };
    SLL<int> b(K, 5);

    int* A = b.SLLToArray();

    for (int i = 0; i < 5; i++) cout << A[i];
    b.print();
    b.removeLast();
    b.addlast(17);
    b.print();
    b.insertBefore(4, 8);
    b.remove(1);
    b.sort();
    b.print();

    delete[] A;
    return 0;
}