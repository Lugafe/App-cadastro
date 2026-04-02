from fastapi import FastAPI
import mysql.connector

app = FastAPI()
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # 👈 libera tudo (pra teste)
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def conectar():
    return mysql.connector.connect(
        host="mysql_db",
        user="root",
        password="Ikigai2020@",
        database="cadastro"
    )

@app.get("/")
def home():
    return {"mensagem": "API funcionando"}

@app.get("/pessoas")
def listar_pessoas():
    conexao = conectar()
    cursor = conexao.cursor(dictionary=True)
    cursor.execute("SELECT * FROM pessoas")
    resultado = cursor.fetchall()
    return resultado

@app.post("/pessoas")
def criar_pessoa(nome: str, telefone: str, cpf: str):
    conexao = conectar()
    cursor = conexao.cursor()
    sql = "INSERT INTO pessoas (nome, telefone, cpf) VALUES (%s,%s,%s)"
    cursor.execute(sql,(nome,telefone,cpf))
    conexao.commit()
    return {"mensagem": "Pessoa cadastrada"}


def criar_tabela():
    conexao = conectar()
    cursor = conexao.cursor()
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS pessoas (
            id INT AUTO_INCREMENT PRIMARY KEY,
            nome VARCHAR(255),
            telefone VARCHAR(20),
            cpf VARCHAR(20)
        )
    """)
    conexao.commit()



