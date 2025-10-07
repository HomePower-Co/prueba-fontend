import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { FlatList, TouchableOpacity, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import "../global.css";
import { Cache } from "../utils/cache";

import { AppDispatch, RootState } from "../store/store";
import { cambioTema } from "../store/temaSlice";

/* COMPONENTS */
import BarraBusqueda from "@/components/barraBusqueda";
import Loader from "@/components/Loader";
import MensajeError from "@/components/MensajeError";
import UsuarioCard from "@/components/usuarioCard";

/* API */
import { obtenerUsuarios } from "@/api/usuariosApi";

export default function UsuariosScreen() {
  const dispatch = useDispatch<AppDispatch>();
  const darkMode = useSelector((state: RootState) => state.theme.darkMode);

  const [usuarios, setUsuarios] = useState<any[]>([]);
  const [usuariosVisibles, setUsuariosVisibles] = useState<any[]>([]);
  const [busqueda, setbusqueda] = useState("");
  const [cargando, setcargando] = useState(true);
  const [error, seterror] = useState(false);
  const [cargandoMas, setCargandoMas] = useState(false);

  const router = useRouter();
  const ITEMS_POR_PAGINA = 5;

  const cargarUsuarios = async () => {
    try {
      setcargando(true);
      seterror(false);
      const cache = await Cache.getItem<any[]>("usuarios");

      if (cache) {
        setUsuarios(cache);
        setUsuariosVisibles(cache.slice(0, ITEMS_POR_PAGINA));
        setcargando(false);
      }

      const data = await obtenerUsuarios();
      setUsuarios(data);
      setUsuariosVisibles(data.slice(0, ITEMS_POR_PAGINA));
      await Cache.setItem("usuarios", data);
    } catch {
      seterror(true);
    } finally {
      setcargando(false);
    }
  };

  const cargarMasUsuarios = () => {
    if (cargandoMas || busqueda.trim() !== "") return; // 🔹 Evita paginar si hay búsqueda
    if (usuariosVisibles.length >= usuarios.length) return;

    setCargandoMas(true);
    setTimeout(() => {
      const nuevos = usuarios.slice(
        usuariosVisibles.length,
        usuariosVisibles.length + ITEMS_POR_PAGINA
      );
      setUsuariosVisibles((prev) => [...prev, ...nuevos]);
      setCargandoMas(false);
    }, 500);
  };

  const filtrarUsuarios = (texto: string) => {
    const busquedaLower = texto.toLowerCase();

    if (busquedaLower.trim() === "") {
      setUsuariosVisibles(usuarios.slice(0, ITEMS_POR_PAGINA));
      return;
    }

    const filtrado = usuarios.filter(
      (u) =>
        u.name.toLowerCase().includes(busquedaLower) ||
        u.email.toLowerCase().includes(busquedaLower)
    );

    setUsuariosVisibles(filtrado);
  };

  useEffect(() => {
    cargarUsuarios();
  }, []);

  useEffect(() => {
    filtrarUsuarios(busqueda);
  }, [busqueda, usuarios]);

  if (cargando) return <Loader />;
  if (error) return <MensajeError onRetry={cargarUsuarios} />;

  return (
    <View className={`${darkMode ? "bg-gray-50" : "bg-stone-950"} flex-1`}>
      <View className="flex-row justify-between items-center">
        <View className="w-11/12">
          <BarraBusqueda value={busqueda} onChangeText={setbusqueda} />
        </View>

        <TouchableOpacity onPress={() => dispatch(cambioTema())}>
          <Ionicons
            name={darkMode ? "sunny" : "moon"}
            size={20}
            color={darkMode ? "#facc15" : "#fff"}
          />
        </TouchableOpacity>
      </View>

      <FlatList
        contentContainerClassName="flex-col justify-center items-center"
        data={usuariosVisibles}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <UsuarioCard
            user={item}
            onPress={(user) =>
              router.push({
                pathname: "/detalles/[id]",
                params: { id: user.id.toString(), avatar: (user.id % 4).toString() },
              })
            }
          />
        )}
        onEndReached={cargarMasUsuarios}
        onEndReachedThreshold={0.3}
        ListFooterComponent={
          cargandoMas && busqueda.trim() === "" ? (
            <Loader  />
          ) : null
        }
      />
    </View>
  );
}
