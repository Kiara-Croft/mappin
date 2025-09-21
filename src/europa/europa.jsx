import styles from "./europa.module.css";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { db } from "../firebase"; // fisierul tau firebase.js
import { collection, addDoc, onSnapshot, doc, updateDoc } from "firebase/firestore";

export default function Europa() {
  const [activeMenu, setActiveMenu] = useState(null);
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("orase");

  const tabs = ["orase", "sate", "mare", "munte", "altele", "vazute"];

  const [cardsByTab, setCardsByTab] = useState({
    orase: [],
    sate: [],
    mare: [],
    munte: [],
    altele: [],
    vazute: [],
  });

  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    visited: false,
    country: "",
    image: "",
    link: "",
  });

  const navItems = {
    europa: ["Orașe", "Sate", "Mare", "Munte", "Altele", "Văzute"],
    asia: ["Orașe", "Altele", "Văzute"],
    africa: ["Mare", "Safari", "Orașe", "Altele", "Văzute"],
    namerica: ["Orașe", "Rezervații naturale", "Altele", "Văzute"],
    samerica: ["Orașe", "Junglă", "Mare", "Munte", "Altele", "Văzute"],
    australia: ["Orașe", "Altele", "Văzute"],
  };

  // --- Firestore: citim cardurile la mount ---
  useEffect(() => {
    const unsub = onSnapshot(collection(db, "europa"), (snapshot) => {
      const temp = { orase: [], sate: [], mare: [], munte: [], altele: [], vazute: [] };
      snapshot.forEach((doc) => {
        const data = doc.data();
        if (tabs.includes(data.tab)) {
          temp[data.tab].push({ ...data, id: doc.id });
        }
      });
      setCardsByTab(temp);
    });
    return () => unsub();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const targetTab = formData.visited ? "vazute" : activeTab;

    // adaugam in UI instant
    setCardsByTab((prev) => ({
      ...prev,
      [targetTab]: [...prev[targetTab], { ...formData }],
    }));

    // adaugam in Firebase
    await addDoc(collection(db, "europa"), {
      ...formData,
      tab: targetTab,
    });

    setFormData({
      title: "",
      visited: false,
      country: "",
      image: "",
      link: "",
    });
    setShowForm(false);
  };

  const toggleVisited = async (tab, index) => {
    const card = { ...cardsByTab[tab][index] };
    const updatedTabs = { ...cardsByTab };

    const newTab = card.visited ? card.originalTab || "orase" : "vazute";

    card.visited = !card.visited;
    card.originalTab = tab;

    updatedTabs[tab] = updatedTabs[tab].filter((_, i) => i !== index);
    updatedTabs[newTab].push(card);
    setCardsByTab(updatedTabs);

    // update Firestore
    if (card.id) {
      const docRef = doc(db, "europa", card.id);
      await updateDoc(docRef, { visited: card.visited, tab: newTab });
    }
  };

  return (
    <div>
      {/* NAVBAR */}
      <nav className={styles.navbar}>
        <div className={styles.left}>
          <h1 className={styles.logoText}>MAPPIN</h1>
        </div>
        <ul className={styles.center}>
          {Object.keys(navItems).map((item) => (
            <li
              key={item}
              className={styles.navItem}
              onClick={() => navigate(`/${item}`)}
              onMouseEnter={() => setActiveMenu(item)}
              onMouseLeave={() => setActiveMenu(null)}
            >
              {item.toUpperCase()}
              {activeMenu === item && (
                <ul className={styles.dropdown}>
                  {navItems[item].map((subItem) => (
                    <li key={subItem} className={styles.dropdownItem}>
                      {subItem}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
        <div className={styles.right}>
          <img src="/logo.png" alt="logo" className={styles.logoImg} />
        </div>
      </nav>

      {/* TABURI */}
      <div className={styles["tabs-container"]}>
        <div className={styles["tabs-header"]}>
          {tabs.map((tab) => (
            <button
              key={tab}
              className={`${styles["tab-button"]} ${
                activeTab === tab ? styles.active : ""
              }`}
              onClick={() => setActiveTab(tab)}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        <div className={styles["tab-content"]}>
          {activeTab !== "vazute" && (
            <button
              className={styles["add-card-button"]}
              onClick={() => setShowForm((prev) => !prev)}
            >
              {showForm ? "Anulează" : "Adaugă un nou card"}
            </button>
          )}

          {showForm && activeTab !== "vazute" && (
            <form
              onSubmit={handleSubmit}
              style={{ margin: "16px 0", display: "flex", flexDirection: "column", gap: "8px" }}
            >
              <input
                type="text"
                name="title"
                placeholder="Titlu"
                value={formData.title}
                onChange={handleChange}
                required
              />
              <input
                type="text"
                name="country"
                placeholder="Țara"
                value={formData.country}
                onChange={handleChange}
                required
              />
              <div className={styles["card-visited"]}>
                <input
                  type="checkbox"
                  name="visited"
                  checked={formData.visited}
                  onChange={handleChange}
                />
                <label>Vizitat</label>
              </div>
              <input
                type="text"
                name="image"
                placeholder="Link imagine"
                value={formData.image}
                onChange={handleChange}
              />
              <input
                type="text"
                name="link"
                placeholder="Link Google Maps"
                value={formData.link}
                onChange={handleChange}
              />
              <button type="submit">Salvează card</button>
            </form>
          )}

          {/* CARDURI */}
          <div className={styles["cards-container"]}>
            {cardsByTab[activeTab].map((card, index) => (
              <div key={index} className={styles.card}>
                <h3 className={styles["card-title"]}>{card.title}</h3>
                <p className={styles["card-country"]}>{card.country}</p>
                <div className={styles["card-visited"]}>
                  <input
                    type="checkbox"
                    checked={card.visited}
                    onChange={() => toggleVisited(activeTab, index)}
                  />
                  <span>Vizitat</span>
                </div>
                {card.image && (
                  <img
                    src={card.image}
                    alt={card.title}
                    style={{ maxWidth: "100%", borderRadius: "12px", marginBottom: "8px" }}
                  />
                )}
                {card.link && (
                  <p className={styles["card-link"]}>
                    <a href={card.link} target="_blank">
                      Vezi pe Google Maps
                    </a>
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
